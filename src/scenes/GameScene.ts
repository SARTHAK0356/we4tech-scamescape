import Phaser from 'phaser';
import { difficultyConfig } from '@/config/difficulty';
import { parseTiledMap } from '@/core/TiledMapLoader';
import { bus } from '@/core/EventBus';
import { store } from '@/core/services';
import { contentService } from '@/core/ContentService';
import { createQuiz, computeLifetimeAccuracy, type QuizSession, type QuizResult } from '@/core/QuizEngine';
import { Player } from '@/entities/Player';
import { KnowledgeKey } from '@/entities/KnowledgeKey';
import { Door } from '@/entities/Door';
import { SwitchEntity } from '@/entities/Switch';
import { FirewallBeamTrap } from '@/entities/Trap';
import { Enemy } from '@/entities/Enemy';
import { AnglerBot } from '@/entities/enemies/AnglerBot';
import { CallerBot } from '@/entities/enemies/CallerBot';
import { InputSystem } from '@/systems/InputSystem';
import { CameraSystem } from '@/systems/CameraSystem';
import { InteractionSystem, type Interactable } from '@/systems/InteractionSystem';
import { CheckpointSystem } from '@/systems/CheckpointSystem';
import { broadcastAlert } from '@/systems/AlertNetwork';
import { FogOfWar } from '@/systems/FogOfWar';
import { enemyConfig } from '@/config/enemyConfig';
import { ENEMY_TEXTURE_KEYS } from '@/utils/textureKeys';
import type { RaycastGrid } from '@/utils/raycast';
import { Hud } from '@/ui/components/Hud';
import { PauseMenu } from '@/ui/components/PauseMenu';
import { showQuizScreen } from '@/ui/components/QuizScreen';
import { showQuizResults } from '@/ui/components/QuizResults';
import { showLevelCardsPanel } from '@/ui/components/LevelCardsPanel';
import { showToast } from '@/ui/components/Toast';
import { showLevelSelect } from '@/ui/screens/LevelSelect';
import { getLevelTiledMap } from '@/scenes/fixtures/levelMaps';
import { playSfx } from '@/audio/Sfx';
import { TILESET_KEY } from '@/utils/textureKeys';
import type { Mode } from '@/types/save';
import type { LevelBlueprint } from '@/types/tiled';
import { t } from '@/core/i18n';

interface GameSceneData {
  levelId: string;
  mode: Mode;
}

const CATCH_COOLDOWN_MS = 1000;

/**
 * The maze scene (GDD §21.3, §23). Consumes a LevelBlueprint generically —
 * every entity is spawned from blueprint data, so GameScene itself carries
 * zero per-level code. M2 sources the blueprint from a hand-built
 * Tiled-JSON-shaped fixture (no Tiled editor available this session); the
 * loading call below is the only line that changes once a real `.tmj` +
 * `load.tilemapTiledJSON` exist (see docs/REVIEW-LATER.md).
 */
export class GameScene extends Phaser.Scene {
  private player!: Player;
  private inputSystem!: InputSystem;
  private cameraSystem!: CameraSystem;
  private interactionSystem!: InteractionSystem;
  private checkpointSystem!: CheckpointSystem;
  private hud!: Hud;
  private pauseMenu!: PauseMenu;

  private doors = new Map<string, Door>();
  private switches: SwitchEntity[] = [];
  private traps: FirewallBeamTrap[] = [];
  private keySprites: KnowledgeKey[] = [];
  private keyBlueprints: LevelBlueprint['keys'] = [];
  private enemies: Enemy[] = [];
  private fog?: FogOfWar;

  private mode: Mode = 'guided';
  private levelId = 'test-room';
  private totalKeys = 0;
  private catchCooldownUntil = 0;
  private tileWidth = 32;
  private busUnsubs: (() => void)[] = [];

  constructor() {
    super('Game');
  }

  init(data: GameSceneData): void {
    this.mode = data.mode ?? 'guided';
    this.levelId = data.levelId ?? 'test-room';
    this.doors.clear();
    this.switches = [];
    this.traps = [];
    this.enemies = [];
    this.keySprites = [];
    this.keyBlueprints = [];
    this.fog = undefined;
    this.catchCooldownUntil = 0;
  }

  create(): void {
    store.dispatch({ type: 'LEVEL_STARTED', levelId: this.levelId, mode: this.mode, at: Date.now() });

    const blueprint = parseTiledMap(getLevelTiledMap(this.levelId));
    const difficulty = difficultyConfig[this.mode];

    this.tileWidth = blueprint.tileWidth;
    const { layer, mapWidthPx, mapHeightPx } = this.buildTilemap(blueprint);
    this.physics.world.setBounds(0, 0, mapWidthPx, mapHeightPx);

    this.player = new Player(this, blueprint.playerSpawn.x, blueprint.playerSpawn.y);
    this.physics.add.collider(this.player, layer);

    this.inputSystem = new InputSystem(this, { joystickSide: 'left', joystickScale: difficulty.ui.joystickScale });
    this.cameraSystem = new CameraSystem(this);
    this.cameraSystem.followPlayer(this.player, mapWidthPx, mapHeightPx);
    this.interactionSystem = new InteractionSystem(this, difficulty.interactRadiusPx);
    this.checkpointSystem = new CheckpointSystem(this, blueprint.playerSpawn);

    this.totalKeys = blueprint.keys.length;
    this.hud = new Hud(() => this.pauseGame());
    this.hud.update(0, this.totalKeys);
    this.pauseMenu = new PauseMenu(
      this.levelId,
      () => this.scene.resume(),
      () => this.quitToLevelSelect(),
    );

    this.spawnCheckpoints(blueprint);
    this.spawnKeys(blueprint);
    this.spawnDoors(blueprint);
    this.spawnSwitches(blueprint);
    this.spawnTraps(blueprint);
    this.spawnEnemies(blueprint);

    // Explorer-mode fog of war (GDD §7.6) — Guided leaves fogRevealTiles null (full visibility).
    if (difficulty.fogRevealTiles !== null) {
      this.fog = new FogOfWar(this, mapWidthPx, mapHeightPx, difficulty.fogRevealTiles * blueprint.tileWidth);
    }

    this.busUnsubs.push(
      bus.on('card:dismissed', () => {
        if (this.scene.isPaused()) this.scene.resume();
        this.inputSystem.reset();
      }),
    );

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.cleanup());
  }

  private buildTilemap(blueprint: LevelBlueprint): {
    layer: Phaser.Tilemaps.TilemapLayer;
    mapWidthPx: number;
    mapHeightPx: number;
  } {
    const map = this.make.tilemap({ data: blueprint.renderGrid, tileWidth: blueprint.tileWidth, tileHeight: blueprint.tileHeight });
    const tileset = map.addTilesetImage(TILESET_KEY, TILESET_KEY, blueprint.tileWidth, blueprint.tileHeight);
    if (!tileset) throw new Error('Failed to create placeholder tileset');
    const layer = map.createLayer(0, tileset, 0, 0);
    if (!layer) throw new Error('Failed to create tilemap layer');
    layer.setCollision(1); // TILE_INDEX.WALL — see utils/textureKeys.ts
    return { layer, mapWidthPx: map.widthInPixels, mapHeightPx: map.heightInPixels };
  }

  /**
   * Explorer spawns no pads at all, leaving the level entrance as the only
   * respawn anchor (see `difficulty.checkpointsEnabled`). Levels still author
   * their checkpoints normally — the mode decides whether they exist.
   */
  private spawnCheckpoints(blueprint: LevelBlueprint): void {
    if (!difficultyConfig[this.mode].checkpointsEnabled) return;
    for (const cp of blueprint.checkpoints) this.checkpointSystem.spawn(cp.id, cp.x, cp.y, this.player);
  }

  private spawnKeys(blueprint: LevelBlueprint): void {
    this.keyBlueprints = blueprint.keys;
    this.placeKeys();
  }

  /** (Re)creates every key pickup in the level from the stored blueprint. */
  private placeKeys(): void {
    for (const key of this.keySprites) key.destroy();
    this.keySprites = [];
    for (const k of this.keyBlueprints) {
      const key = new KnowledgeKey(this, k.x, k.y, k.id);
      this.physics.add.overlap(this.player, key, () => this.handleKeyCollected(key));
      this.keySprites.push(key);
    }
  }

  private spawnDoors(blueprint: LevelBlueprint): void {
    for (const d of blueprint.doors) {
      const door = new Door(this, d.x, d.y, d.id, d.kind);
      this.physics.add.collider(this.player, door);
      this.doors.set(d.id, door);
      if (d.kind === 'exit') this.wireExitDoor(door);
    }
  }

  private spawnSwitches(blueprint: LevelBlueprint): void {
    for (const s of blueprint.switches) {
      const sw = new SwitchEntity(this, s.x, s.y, s.id, s.kind, s.targetDoorId);
      this.switches.push(sw);
      const interactable: Interactable = { id: sw.switchId, x: sw.x, y: sw.y, onInteract: () => this.activateSwitch(sw) };
      this.interactionSystem.register(interactable);
    }
  }

  private spawnTraps(blueprint: LevelBlueprint): void {
    for (const t of blueprint.traps) {
      if (t.trapType !== 'firewallBeam') continue; // other 8 trap types land with their levels at M7
      const cycleMs = typeof t.params.cycleMs === 'number' ? t.params.cycleMs : 2000;
      const trap = new FirewallBeamTrap(this, t.x, t.y, t.id, cycleMs);
      this.traps.push(trap);
      this.physics.add.overlap(this.player, trap, () => {
        if (trap.isDangerous()) this.handleCatch();
      });
    }
  }

  private spawnEnemies(blueprint: LevelBlueprint): void {
    const grid: RaycastGrid = {
      wallGrid: blueprint.wallGrid,
      tileWidth: blueprint.tileWidth,
      tileHeight: blueprint.tileHeight,
    };
    const difficulty = difficultyConfig[this.mode];
    const patrolsById = new Map(blueprint.patrols.map((p) => [p.id, p]));

    for (const spawn of blueprint.enemySpawns) {
      const patrol = spawn.patrolId ? patrolsById.get(spawn.patrolId) : undefined;
      let enemy: Enemy;
      switch (spawn.enemyType) {
        case 'angler':
          enemy = new AnglerBot(this, spawn.x, spawn.y, spawn.id, patrol, grid, difficulty, spawn.params);
          break;
        case 'caller':
          enemy = new CallerBot(this, spawn.x, spawn.y, spawn.id, ENEMY_TEXTURE_KEYS.caller, patrol, grid, difficulty);
          break;
        default:
          enemy = new Enemy(this, spawn.x, spawn.y, spawn.id, ENEMY_TEXTURE_KEYS.patrol, patrol, grid, difficulty);
          break;
      }
      this.enemies.push(enemy);
      this.physics.add.overlap(this.player, enemy, () => {
        if (enemy.isCatching()) this.handleCatch();
      });
    }
  }

  private handleKeyCollected(key: KnowledgeKey): void {
    if (!key.collect()) return;
    playSfx('keyCollected');
    const at = Date.now();
    store.dispatch({ type: 'KEY_COLLECTED', keyId: key.keyId, at });
    const collectedInLevel = store.getState().session.keysCollected.length;
    bus.emit('key:collected', { keyId: key.keyId, levelId: this.levelId, collectedInLevel, totalInLevel: this.totalKeys });
    this.hud.update(collectedInLevel, this.totalKeys);
    // Drop any held direction before the card modal suspends the update loop,
    // or the player resumes still walking that way.
    this.inputSystem.reset();
    this.scene.pause();
  }

  private activateSwitch(sw: SwitchEntity): void {
    const door = this.doors.get(sw.targetDoorId);
    if (!door) return;
    if (sw.kind === 'toggle') {
      door.setOpen(!door.isOpen());
      sw.setActiveVisual(door.isOpen());
      playSfx(door.isOpen() ? 'doorOpen' : 'doorClose');
      return;
    }
    // Timed: open now, auto-close after 8s (GDD §7.5) unless re-triggered first.
    door.setOpen(true);
    sw.setActiveVisual(true);
    playSfx('doorOpen');
    this.time.delayedCall(8000, () => {
      if (door.active) {
        door.setOpen(false);
        sw.setActiveVisual(false);
        // The auto-close is the one door event the player didn't ask for —
        // hearing it is the only warning that the way through just shut.
        playSfx('doorClose');
      }
    });
  }

  private wireExitDoor(door: Door): void {
    const interactable: Interactable = {
      id: door.doorId,
      x: door.x,
      y: door.y,
      onInteract: () => {
        const collected = store.getState().session.keysCollected.length;
        if (collected < this.totalKeys) {
          playSfx('doorLocked');
          showToast(t('toast.collectKeys', { collected, total: this.totalKeys }));
          return;
        }
        playSfx('doorOpen');
        this.launchQuiz();
      },
    };
    this.interactionSystem.register(interactable);
  }

  /** Exit-door quiz gate (GDD §12.2): pauses gameplay, runs a fresh randomized session, then shows Results. */
  private launchQuiz(): void {
    bus.emit('quiz:requested', { levelId: this.levelId });
    const state = store.getState();
    const difficulty = difficultyConfig[this.mode];
    const levelMeta = contentService.getLevelMeta(this.levelId);
    const pool = contentService.getQuestionPool(this.levelId);
    const count = levelMeta?.quiz.count ?? pool.length;

    const session = createQuiz({
      levelId: this.levelId,
      pool,
      count,
      collectedKeyIds: state.session.keysCollected,
      lifetimeAccuracy: computeLifetimeAccuracy(state.save.knowledge.collected),
      hintPolicy: difficulty.quiz.hintPolicy,
      mode: this.mode,
    });

    this.scene.pause();
    const timerSec = state.save.settings.quizTimer ? difficulty.quiz.timerSec : null;
    showQuizScreen(
      session,
      { timerSec, locale: state.save.settings.locale, catchCount: state.session.catchCount },
      (result, finalSession) => {
        this.recordQuizAnswers(finalSession);
        this.showQuizResultsPanel(result);
      },
    );
  }

  /** Feeds every answered question's correctness back into each related card's accuracy record (GDD §12.6, §16). */
  private recordQuizAnswers(session: QuizSession): void {
    const at = Date.now();
    for (const record of Object.values(session.answers)) {
      const sq = session.questions.find((q) => q.question.id === record.questionId);
      if (!sq) continue;
      store.dispatch({ type: 'QUIZ_ANSWERED', keyIds: sq.question.relatedKeyIds, correct: record.correct, at });
    }
  }

  private showQuizResultsPanel(result: QuizResult): void {
    const state = store.getState();
    bus.emit('quiz:finished', { levelId: this.levelId, passed: result.passed, scorePct: result.scorePct });
    const timeMs = Date.now() - state.session.startedAt;
    const catches = state.session.catchCount;

    if (result.passed) {
      playSfx('victory');
      store.dispatch({
        type: 'LEVEL_COMPLETED',
        levelId: this.levelId,
        mode: this.mode,
        stars: result.stars,
        quizPct: result.scorePct,
        timeMs,
        at: Date.now(),
      });
      showQuizResults(result, { timeMs, catches }, {
        onContinue: () => {
          this.scene.stop();
          showLevelSelect();
        },
      });
      return;
    }

    showQuizResults(result, { timeMs, catches }, {
      onReviewCards: () => showLevelCardsPanel(this.levelId, () => this.showQuizResultsPanel(result)),
      onRetry: () => this.launchQuiz(),
      onBackToMaze: () => this.scene.resume(),
    });
  }

  private handleCatch(): void {
    if (this.time.now < this.catchCooldownUntil) return;
    this.catchCooldownUntil = this.time.now + CATCH_COOLDOWN_MS;
    const dropKeys = difficultyConfig[this.mode].keysLostOnCatch;
    store.dispatch({ type: 'PLAYER_CAUGHT', dropKeys });
    bus.emit('player:caught', { levelId: this.levelId, catchCount: store.getState().session.catchCount });
    playSfx('caught');
    this.cameras.main.flash(150, 255, 107, 107);
    this.checkpointSystem.respawn(this.player);
    for (const enemy of this.enemies) enemy.reset();
    this.inputSystem.reset();
    if (dropKeys) {
      // The run's keys are forfeit, so put every pickup back in the maze —
      // clearing the counter without respawning them would leave the level
      // impossible to finish.
      this.placeKeys();
      this.hud.update(0, this.totalKeys);
      showToast(t('toast.keysLost'));
    }
  }

  private pauseGame(): void {
    this.scene.pause();
    this.pauseMenu.show();
  }

  private quitToLevelSelect(): void {
    this.scene.stop();
    showLevelSelect();
  }

  override update(_time: number, delta: number): void {
    const intent = this.inputSystem.getIntent();
    const speed = difficultyConfig[this.mode].player.speed;
    this.player.applyIntent(intent.move, speed);
    this.interactionSystem.update(this.player.x, this.player.y, intent.interactPressed);
    for (const trap of this.traps) trap.tick(delta);
    this.tickEnemies(delta);
    this.fog?.update(this.player.x, this.player.y);
  }

  /** Ticks every enemy's FSM/movement/cone, applying Explorer-mode alert broadcasts from any enemy in CHASE (§13.2). */
  private tickEnemies(deltaMs: number): void {
    const alertMap = new Map<string, { x: number; y: number }>();
    if (this.mode === 'explorer') {
      for (const source of this.enemies) {
        if (source.fsm.mode !== 'CHASE' || !source.fsm.lastKnownPlayer) continue;
        const candidates = this.enemies.map((e) => ({
          id: e.enemyId,
          x: e.x,
          y: e.y,
          recruitable: e.fsm.mode === 'PATROL' || e.fsm.mode === 'SUSPICIOUS',
        }));
        const recruited = broadcastAlert(
          candidates,
          source.x,
          source.y,
          enemyConfig.alertBroadcastRadiusTiles * this.tileWidth,
          enemyConfig.maxAlertResponders,
          source.enemyId,
        );
        for (const id of recruited) alertMap.set(id, source.fsm.lastKnownPlayer);
      }
    }
    for (const enemy of this.enemies) {
      const alertPos = alertMap.get(enemy.enemyId) ?? null;
      enemy.tick({
        playerX: this.player.x,
        playerY: this.player.y,
        deltaMs,
        alerted: alertPos !== null,
        alertPos,
      });
    }
  }

  private cleanup(): void {
    this.inputSystem.destroy();
    this.interactionSystem.destroy();
    this.hud.destroy();
    this.pauseMenu.destroy();
    this.fog?.destroy();
    this.fog = undefined;
    for (const unsub of this.busUnsubs) unsub();
    this.busUnsubs = [];
  }
}
