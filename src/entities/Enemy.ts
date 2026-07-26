/**
 * Enemy base (GDD §13.2). Phaser-coupled glue over the pure modules:
 * `core/EnemyFSM.ts` (state transitions), `systems/VisionSystem.ts` (sight),
 * `systems/Pathfinder.ts` (chase/search movement). Explicit `tick(ctx)` called
 * from GameScene.update() — same pattern as `entities/Trap.ts` — rather than
 * Phaser's implicit preUpdate, for consistency and lower risk.
 *
 * Untested beyond typecheck/build: no browser tool available to visually
 * verify cone rendering or movement feel this session (see docs/ISSUES.md).
 */

import Phaser from 'phaser';
import { distance } from '@/utils/geometry';
import { canSee, type VisionCone } from '@/systems/VisionSystem';
import { findPath, pixelToGrid, gridToPixelCenter } from '@/systems/Pathfinder';
import { computeJunctions, junctionsNear, type GridCell } from '@/utils/mazeGraph';
import { castRay, type RaycastGrid } from '@/utils/raycast';
import { tickEnemyFSM, createInitialFSMState, type EnemyFSMState, type EnemyFSMConfig } from '@/core/EnemyFSM';
import { enemyConfig } from '@/config/enemyConfig';
import type { DifficultyConfig } from '@/config/difficulty';
import { VISION_CONE_COLORS } from '@/utils/textureKeys';
import type { PatrolBlueprint } from '@/types/tiled';

export interface EnemyTickContext {
  playerX: number;
  playerY: number;
  deltaMs: number;
  /** External CHASE trigger from AlertNetwork.broadcastAlert (Explorer mode). */
  alerted: boolean;
  alertPos: { x: number; y: number } | null;
}

const WAYPOINT_ARRIVE_PX = 4;

export class Enemy extends Phaser.Physics.Arcade.Sprite {
  readonly enemyId: string;
  fsm: EnemyFSMState = createInitialFSMState();

  protected readonly grid: RaycastGrid;
  protected readonly difficulty: DifficultyConfig;
  protected readonly patrol: PatrolBlueprint | undefined;
  protected readonly junctions: GridCell[];
  protected facingDeg = 0;

  private waypointIndex = 0;
  private path: GridCell[] = [];
  private repathAccumMs = Infinity;
  private cone: Phaser.GameObjects.Graphics;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    enemyId: string,
    textureKey: string,
    patrol: PatrolBlueprint | undefined,
    grid: RaycastGrid,
    difficulty: DifficultyConfig,
  ) {
    super(scene, x, y, textureKey);
    this.enemyId = enemyId;
    this.patrol = patrol;
    this.grid = grid;
    this.difficulty = difficulty;
    this.junctions = computeJunctions(grid.wallGrid);

    scene.add.existing(this);
    scene.physics.add.existing(this);
    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setAllowGravity(false);
    this.setDepth(60);

    this.cone = scene.add.graphics();
    this.cone.setDepth(59);
  }

  /** Advances FSM + movement + cone rendering by one frame. */
  tick(ctx: EnemyTickContext): void {
    const canSeePlayer = canSee(
      this.grid,
      { x: this.x, y: this.y },
      this.visionCone,
      { x: ctx.playerX, y: ctx.playerY },
    );
    const heard = this.checkHearing(ctx);
    const alerted = ctx.alerted || heard;
    const alertPos = ctx.alerted ? ctx.alertPos : heard ? { x: ctx.playerX, y: ctx.playerY } : null;

    this.fsm = tickEnemyFSM(
      this.fsm,
      {
        deltaMs: ctx.deltaMs,
        canSeePlayer,
        playerPos: canSeePlayer ? { x: ctx.playerX, y: ctx.playerY } : null,
        reachedPatrolAnchor: this.fsm.mode === 'RETURN' && this.reachedPatrolAnchor(),
        alerted,
        alertPos,
        forceReset: false,
      },
      this.fsmConfig,
    );

    this.applyMovement(ctx.deltaMs);
    this.redrawCone();
  }

  isCatching(): boolean {
    return this.fsm.mode === 'CHASE';
  }

  /** Snaps the enemy back to PATROL — call after a catch/respawn cycle (GDD §13.2). */
  reset(): void {
    this.fsm = createInitialFSMState();
    this.path = [];
    this.waypointIndex = 0;
  }

  override destroy(fromScene?: boolean): void {
    this.cone.destroy();
    super.destroy(fromScene);
  }

  /** Hook for noise-based detection (Caller variant); default disabled. */
  protected checkHearing(_ctx: EnemyTickContext): boolean {
    return false;
  }

  /** Hook for PATROL-state behavior; default follows the Tiled patrol polyline. Angler overrides to sweep in place. */
  protected patrolBehavior(body: Phaser.Physics.Arcade.Body, _deltaMs: number): void {
    this.movePatrol(body, this.difficulty.enemy.patrolSpeed);
  }

  private get visionCone(): VisionCone {
    return {
      facingDeg: this.facingDeg,
      angleDeg: this.difficulty.enemy.visionAngleDeg,
      rangeTiles: this.difficulty.enemy.visionRangeTiles,
    };
  }

  private get fsmConfig(): EnemyFSMConfig {
    return {
      spotTimeMs: this.difficulty.enemy.spotTimeSec * 1000,
      searchDurationMs: this.difficulty.enemy.searchDurationSec * 1000,
      loseSightGraceMs: enemyConfig.loseSightGraceMs,
    };
  }

  private reachedPatrolAnchor(): boolean {
    const anchor = this.patrol?.points[0];
    if (!anchor) return true;
    return distance(this.x, this.y, anchor.x, anchor.y) <= WAYPOINT_ARRIVE_PX * 2;
  }

  private applyMovement(deltaMs: number): void {
    const body = this.body as Phaser.Physics.Arcade.Body;
    switch (this.fsm.mode) {
      case 'PATROL':
        this.patrolBehavior(body, deltaMs);
        break;
      case 'SUSPICIOUS':
        body.setVelocity(0, 0);
        if (this.fsm.lastKnownPlayer) this.facePoint(this.fsm.lastKnownPlayer);
        break;
      case 'CHASE':
        this.moveTowardTarget(body, this.fsm.lastKnownPlayer, this.difficulty.enemy.chaseSpeed, deltaMs, true);
        break;
      case 'SEARCH':
        this.moveTowardTarget(body, this.searchTarget(), this.difficulty.enemy.patrolSpeed, deltaMs, false);
        break;
      case 'RETURN':
        this.moveTowardTarget(body, this.patrol?.points[0] ?? null, this.difficulty.enemy.patrolSpeed, deltaMs, false);
        break;
    }
  }

  private movePatrol(body: Phaser.Physics.Arcade.Body, speed: number): void {
    if (!this.patrol || this.patrol.points.length === 0) {
      body.setVelocity(0, 0);
      return;
    }
    const target = this.patrol.points[this.waypointIndex % this.patrol.points.length]!;
    if (distance(this.x, this.y, target.x, target.y) <= WAYPOINT_ARRIVE_PX) {
      this.waypointIndex = (this.waypointIndex + 1) % this.patrol.points.length;
      body.setVelocity(0, 0);
      return;
    }
    this.moveToward(body, target.x, target.y, speed);
  }

  private moveTowardTarget(
    body: Phaser.Physics.Arcade.Body,
    target: { x: number; y: number } | null,
    speed: number,
    deltaMs: number,
    repath: boolean,
  ): void {
    if (!target) {
      body.setVelocity(0, 0);
      return;
    }
    if (repath) {
      this.repathAccumMs += deltaMs;
      if (this.repathAccumMs >= enemyConfig.chaseRepathMs) {
        this.repathAccumMs = 0;
        this.repathTo(target);
      }
    } else if (this.path.length === 0) {
      this.repathTo(target);
    }

    const waypoint = this.path[0];
    if (!waypoint) {
      this.moveToward(body, target.x, target.y, speed);
      return;
    }
    const wp = gridToPixelCenter(waypoint, this.grid.tileWidth, this.grid.tileHeight);
    if (distance(this.x, this.y, wp.x, wp.y) <= WAYPOINT_ARRIVE_PX) {
      this.path.shift();
    }
    this.moveToward(body, wp.x, wp.y, speed);
  }

  private repathTo(target: { x: number; y: number }): void {
    const start = pixelToGrid(this.x, this.y, this.grid.tileWidth, this.grid.tileHeight);
    const goal = pixelToGrid(target.x, target.y, this.grid.tileWidth, this.grid.tileHeight);
    this.path = findPath(this.grid.wallGrid, start, goal) ?? [];
    if (this.path.length > 0) this.path.shift(); // drop the current cell
  }

  private searchTarget(): { x: number; y: number } | null {
    if (!this.fsm.lastKnownPlayer) return null;
    const center = pixelToGrid(
      this.fsm.lastKnownPlayer.x,
      this.fsm.lastKnownPlayer.y,
      this.grid.tileWidth,
      this.grid.tileHeight,
    );
    const nearby = junctionsNear(this.junctions, center, enemyConfig.searchJunctionRadiusTiles);
    const cell = nearby[0] ?? center;
    return gridToPixelCenter(cell, this.grid.tileWidth, this.grid.tileHeight);
  }

  private moveToward(body: Phaser.Physics.Arcade.Body, tx: number, ty: number, speed: number): void {
    const dx = tx - this.x;
    const dy = ty - this.y;
    const len = Math.hypot(dx, dy);
    if (len < 0.5) {
      body.setVelocity(0, 0);
      return;
    }
    body.setVelocity((dx / len) * speed, (dy / len) * speed);
    this.facingDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
  }

  private facePoint(p: { x: number; y: number }): void {
    this.facingDeg = (Math.atan2(p.y - this.y, p.x - this.x) * 180) / Math.PI;
  }

  private redrawCone(): void {
    this.cone.clear();
    const color = VISION_CONE_COLORS[this.fsm.mode];
    this.cone.fillStyle(color, 0.18);
    this.cone.lineStyle(1, color, 0.4);

    const rays = enemyConfig.visionRaysPerCone;
    const halfAngle = this.visionCone.angleDeg / 2;
    const rangePx = this.visionCone.rangeTiles * this.grid.tileWidth;
    const points: Phaser.Math.Vector2[] = [new Phaser.Math.Vector2(this.x, this.y)];
    for (let i = 0; i <= rays; i++) {
      const angle = this.facingDeg - halfAngle + (i / rays) * (halfAngle * 2);
      const hit = castRay(this.grid, this.x, this.y, angle, rangePx);
      points.push(new Phaser.Math.Vector2(hit.x, hit.y));
    }
    this.cone.fillPoints(points, true);
    this.cone.strokePoints(points, true);
  }
}
