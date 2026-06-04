import type { ChatMessage } from '../types/message';
import { exportChatAsMarkdown } from '../utils/export-chat';
import styles from './export-actions.module.css';

interface ExportChatButtonProps {
  messages: ChatMessage[];
}

export function ExportChatButton({ messages }: ExportChatButtonProps) {
  return (
    <button
      type="button"
      className={styles.button}
      disabled={messages.length === 0}
      onClick={() => exportChatAsMarkdown(messages)}
    >
      Exportar chat
    </button>
  );
}
