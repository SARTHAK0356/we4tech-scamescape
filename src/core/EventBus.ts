/**
 * Typed pub/sub bridge between the Phaser canvas world and the DOM UI layer (GDD §21.2).
 * Zero dependencies, zero Phaser imports.
 */

// Event map grows as systems land. Payload type per event name.
// (type alias, not interface — must satisfy Record<string, unknown>)
export type GameEvents = {
  /** A knowledge key was picked up in the maze → DOM shows the card modal. */
  'key:collected': { keyId: string; levelId: string; collectedInLevel: number; totalInLevel: number };
  /** DOM card modal dismissed → gameplay resumes. */
  'card:dismissed': { keyId: string };
  /** Exit door interacted with all keys → launch quiz. */
  'quiz:requested': { levelId: string };
  /** Quiz finished. */
  'quiz:finished': { levelId: string; passed: boolean; scorePct: number };
  /** Player caught by an enemy. */
  'player:caught': { levelId: string; catchCount: number };
  /** Generic UI navigation request (router consumes). */
  'ui:navigate': { screen: string; params?: Record<string, unknown> };
};

type Handler<T> = (payload: T) => void;

export class EventBus<Events extends Record<string, unknown> = GameEvents> {
  private handlers = new Map<keyof Events, Set<Handler<never>>>();

  on<K extends keyof Events>(event: K, handler: Handler<Events[K]>): () => void {
    let set = this.handlers.get(event);
    if (!set) {
      set = new Set();
      this.handlers.set(event, set);
    }
    set.add(handler as Handler<never>);
    return () => this.off(event, handler);
  }

  once<K extends keyof Events>(event: K, handler: Handler<Events[K]>): () => void {
    const off = this.on(event, (payload) => {
      off();
      handler(payload);
    });
    return off;
  }

  off<K extends keyof Events>(event: K, handler: Handler<Events[K]>): void {
    this.handlers.get(event)?.delete(handler as Handler<never>);
  }

  emit<K extends keyof Events>(event: K, payload: Events[K]): void {
    const set = this.handlers.get(event);
    if (!set) return;
    // Copy so handlers that unsubscribe (or subscribe) mid-emit don't mutate the iteration.
    for (const handler of [...set]) {
      (handler as Handler<Events[K]>)(payload);
    }
  }

  clear(): void {
    this.handlers.clear();
  }
}

/** App-wide singleton bus. Systems may also create private buses for isolation. */
export const bus = new EventBus<GameEvents>();
