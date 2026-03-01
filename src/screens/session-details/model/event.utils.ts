import { TimelineEvent, EventCategory } from './event.types';

export const categorizeEvent = (type: string): EventCategory => {
  if (type.startsWith('nav.')) return 'navigation';
  if (type.startsWith('ui.')) return 'ui';
  if (type.startsWith('net.')) return 'network';
  if (type.startsWith('error.')) return 'error';
  if (type.startsWith('console.')) return 'console';
  if (type.startsWith('perf.')) return 'performance';
  return 'unknown';
};

export const buildTimeline = (events: any[]): TimelineEvent[] => {
  const requestMap = new Map<string, boolean>();
  const result: TimelineEvent[] = [];

  events.forEach((event, index) => {
    const type: string = event.type ?? 'unknown';
    const category = categorizeEvent(type);

    const requestId =
      typeof event.data === 'object' && event.data && 'requestId' in event.data
        ? String((event.data as any).requestId)
        : undefined;

    // отметим запрос как незавершенный
    if (type === 'net.request' && requestId) {
      requestMap.set(requestId, false);
    }

    // если это завершение запроса
    if (
      ['net.response', 'net.error', 'net.abort'].includes(type) &&
      requestId &&
      requestMap.has(requestId)
    ) {
      requestMap.set(requestId, true);
    }

    result.push({
      id: event.eventId ?? `unknown_${index}`,
      ts: event.ts ?? 0,
      type,
      category,
      requestId,
      raw: event,
      stableIndex: index,
    });
  });

  // вторым проходом отмечаем pending
  result.forEach(event => {
    if (
      event.type === 'net.request' &&
      event.requestId &&
      requestMap.get(event.requestId) === false
    ) {
      event.isPending = true;
    }
  });

  // стабильная сортировка
  result.sort((a, b) => a.ts - b.ts || a.stableIndex - b.stableIndex);

  return result;
};
