import type { ChatMessage } from '../types/message';
import { formatMessageDateTime } from './format-time';

function downloadFile(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}

function buildExportFilename(): string {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');

  return `local-llm-lab-chat-${timestamp}.md`;
}

function getRoleLabel(role: ChatMessage['role']): string {
  if (role === 'user') {
    return 'Usuario';
  }

  if (role === 'assistant') {
    return 'Asistente';
  }

  return 'Sistema';
}

export function exportChatAsMarkdown(messages: ChatMessage[]) {
  if (messages.length === 0) {
    return;
  }

  const appName = import.meta.env.VITE_APP_NAME ?? 'Local LLM Lab';
  const exportedAt = formatMessageDateTime(new Date().toISOString());

  const body = messages
    .map((message) => {
      const time = formatMessageDateTime(message.sentAt);
      const role = getRoleLabel(message.role);

      return `## ${role} · ${time}\n\n${message.content}`;
    })
    .join('\n\n---\n\n');

  const content = `# ${appName} - Exportación de chat\n\nExportado: ${exportedAt}\n\n---\n\n${body}\n`;

  downloadFile(content, buildExportFilename(), 'text/markdown;charset=utf-8');
}
