const MS_IN_HOUR = 1000 * 60 * 60

const DATE_FORMATTER = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
})

const TIME_FORMATTER = new Intl.DateTimeFormat('ru-RU', {
  hour: '2-digit',
  minute: '2-digit',
})

/* Форматирует ISO-дату в строку вида «20 марта в 19:00». */
export function formatDateTime(isoDate: string): string {
  const date = new Date(isoDate)

  return `${DATE_FORMATTER.format(date)} в ${TIME_FORMATTER.format(date)}`
}

/* Возвращает число полных часов до указанной даты. Если дата уже в прошлом — возвращает 0.*/
export function getHoursLeft(isoDate: string): number {
  const diff = new Date(isoDate).getTime() - Date.now()

  if (diff <= 0) {
    return 0
  }

  return Math.floor(diff / MS_IN_HOUR)
}
