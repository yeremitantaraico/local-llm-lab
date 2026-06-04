import type { FormEvent } from 'react';
import styles from './input-bar.module.css';

interface InputBarProps {
  value: string;
  isLoading: boolean;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

export function InputBar({
  value,
  isLoading,
  onChange,
  onSubmit,
}: InputBarProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.label} htmlFor="chat-input">
        Escribe tu mensaje
      </label>
      <div className={styles.row}>
        <textarea
          id="chat-input"
          className={styles.input}
          rows={2}
          placeholder="Describe tu consulta..."
          value={value}
          disabled={isLoading}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault();
              onSubmit();
            }
          }}
        />
        <button
          type="submit"
          className={styles.button}
          disabled={isLoading || value.trim().length === 0}
        >
          Enviar
        </button>
      </div>
    </form>
  );
}
