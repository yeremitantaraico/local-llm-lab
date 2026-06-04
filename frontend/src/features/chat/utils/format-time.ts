export function createMessageTimestamp(): string {
  return new Date().toISOString();
}

export function formatMessageTime(sentAt: string): string {
  return new Intl.DateTimeFormat('es-PE', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date(sentAt));
}

export function formatMessageDateTime(sentAt: string): string {
  return new Intl.DateTimeFormat('es-PE', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(new Date(sentAt));
}
