import type { ChatMessage } from '../types/message';
import { ExportChatButton } from './ExportChatButton';
import styles from './header.module.css';

interface HeaderProps {
  messages: ChatMessage[];
}

export function Header({ messages }: HeaderProps) {
  const appName = import.meta.env.VITE_APP_NAME ?? 'Atención al cliente';

  return (
    <header className={styles.header}>
      <div className={styles.info}>
        <p className={styles.badge}>En línea</p>
        <h1 className={styles.title}>{appName}</h1>
        <p className={styles.subtitle}>Chat de soporte con asistente local</p>
      </div>

      <div className={styles.tools}>
        <ExportChatButton messages={messages} />
      </div>
    </header>
  );
}
