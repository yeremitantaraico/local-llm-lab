import { useEffect, useRef } from 'react';
import type { ChatMessage } from '../types/message';
import { MessageBubble } from './MessageBubble';
import styles from './list.module.css';

interface MessageListProps {
  messages: ChatMessage[];
  isLoading: boolean;
}

export function MessageList({ messages, isLoading }: MessageListProps) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <section className={styles.list} aria-live="polite">
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}

      {isLoading ? (
        <div className={styles.typing} aria-label="El asistente está escribiendo">
          <span />
          <span />
          <span />
        </div>
      ) : null}

      <div ref={endRef} />
    </section>
  );
}
