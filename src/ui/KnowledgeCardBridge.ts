/**
 * Wires the app-wide EventBus 'key:collected' event to the DOM card modal
 * (GDD §21.2 hybrid architecture: Phaser emits, DOM reacts). Set up once at
 * boot — independent of any single GameScene instance so it survives scene
 * restarts/level transitions.
 */

import { bus } from '@/core/EventBus';
import { store } from '@/core/services';
import { contentService } from '@/core/ContentService';
import { showKnowledgeCardModal } from '@/ui/components/KnowledgeCardModal';
import { showToast } from '@/ui/components/Toast';
import { t } from '@/core/i18n';

export function initKnowledgeCardBridge(): void {
  bus.on('key:collected', ({ keyId, collectedInLevel, totalInLevel }) => {
    const locale = store.getState().save.settings.locale;
    const resume = (): void => {
      showToast(t('toast.savedToLibrary', { collected: collectedInLevel, total: totalInLevel }));
      bus.emit('card:dismissed', { keyId });
    };

    const entry = contentService.getCard(keyId);
    if (!entry) {
      console.warn(`[KnowledgeCardBridge] no content authored for keyId "${keyId}" — resuming without a card`);
      resume();
      return;
    }
    showKnowledgeCardModal(entry, locale, resume);
  });
}
