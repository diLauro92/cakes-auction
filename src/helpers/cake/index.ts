import type { Cake } from '@/types'
import { formatDateTime, getHoursLeft } from '@/helpers/date'
import { pluralizeRu } from '@/helpers/plural'

const HOUR_FORMS: [string, string, string] = ['час', 'часа', 'часов']

export function getCakeStatusText(cake: Cake): string {
    if (cake.active) {
        const hours = getHoursLeft(cake.endDate)

        return `Идёт, осталось ${hours} ${pluralizeRu(hours, HOUR_FORMS)}`
    }

    return `Начнётся ${formatDateTime(cake.startDate)}`
}

export function getCakeDeliveryText(cake: Cake): string {
    return cake.delivery ? 'Есть доставка' : 'Доставки нет'
}