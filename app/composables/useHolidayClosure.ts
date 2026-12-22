export const HOLIDAY_FROM = '23.\u00a012.'
export const HOLIDAY_TO = '3.\u00a01.'
export const HOLIDAY_REOPENS = '4.\u00a01.\u00a02027'

const HIDE_FROM = Date.parse('2027-01-04T00:00:00+01:00')
const DISMISS_KEY = 'vanoce-2026-zavreno'

/** Whether the Christmas notice should still show. */
export function useHolidayClosure() {
  const holidayActive = ref(true)
  onMounted(() => { holidayActive.value = Date.now() < HIDE_FROM })
  return { holidayActive }
}

/** Popup state, remembered per browser once closed. */
export function useHolidayPopup() {
  const visible = ref(false)

  onMounted(() => {
    let dismissed = false
    try { dismissed = localStorage.getItem(DISMISS_KEY) === '1' } catch {}
    visible.value = !dismissed && Date.now() < HIDE_FROM
  })

  const dismiss = () => {
    visible.value = false
    try { localStorage.setItem(DISMISS_KEY, '1') } catch {}
  }

  return { visible, dismiss }
}
