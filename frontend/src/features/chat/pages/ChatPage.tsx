import { Header } from '../components/Header';
import { InputBar } from '../components/InputBar';
import { MessageList } from '../components/MessageList';
import { useChat } from '../hooks/use-chat';
import styles from './page.module.css';

export function ChatPage() {
  const { messages, input, isLoading, error, setInput, sendMessage } =
    useChat();

  return (
    <main className={styles.page}>
      <section className={styles.panel}>
        <Header messages={messages} />

        <div className={styles.content}>
          <MessageList messages={messages} isLoading={isLoading} />

          {error ? (
            <p className={styles.error} role="alert">
              {error}
            </p>
          ) : null}
        </div>

        <InputBar
          value={input}
          isLoading={isLoading}
          onChange={setInput}
          onSubmit={sendMessage}
        />
      </section>
    </main>
  );
}
