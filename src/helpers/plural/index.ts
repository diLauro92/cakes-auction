/*Выбирает правильную форму русского слова по числу.
 *forms — [одна, две, пять], например ['час', 'часа', 'часов']. */
export function pluralizeRu(count: number, forms: [string, string, string]): string {
  const absCount = Math.abs(count) % 100
  const tens = absCount % 10

  if (absCount > 10 && absCount < 20) {
    return forms[2]
  }

  if (tens > 1 && tens < 5) {
    return forms[1]
  }

  if (tens === 1) {
    return forms[0]
  }

  return forms[2]
}
