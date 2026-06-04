import { formatMessageTime } from '../utils/format-time';
import type { ChatMessage } from '../types/message';
import { MarkdownContent } from './MarkdownContent';
import styles from './bubble.module.css';

interface MessageBubbleProps {
  message: ChatMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <article
      className={`${styles.bubble} ${isUser ? styles.user : styles.assistant}`}
    >
      <div className={styles.meta}>
        <span className={styles.label}>{isUser ? 'Tú' : 'Asistente'}</span>
        <time className={styles.time} dateTime={message.sentAt}>
          {formatMessageTime(message.sentAt)}
        </time>
      </div>
      <MarkdownContent
        content={message.content}
        variant={isUser ? 'user' : 'assistant'}
      />
    </article>
  );
}
