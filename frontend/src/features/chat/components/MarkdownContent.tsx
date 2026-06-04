import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import styles from './markdown-content.module.css';

interface MarkdownContentProps {
  content: string;
  variant: 'user' | 'assistant';
}

export function MarkdownContent({ content, variant }: MarkdownContentProps) {
  return (
    <div className={`${styles.markdown} ${styles[variant]}`}>
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
    </div>
  );
}
