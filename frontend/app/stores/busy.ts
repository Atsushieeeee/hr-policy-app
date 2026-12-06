// 書き込みのAPIを呼んでいる間、画面全体にマスクを出して、操作を受け付けないようにする。
// すぐ終わる操作でちらつかないよう、一定時間が過ぎてから表示する。表示は components/common/BusyMask.vue が行う。
const SHOW_DELAY_MS = 300

export const useBusyStore = defineStore('busy', () => {
  const visible = ref(false)
  let pending = 0
  let timer: ReturnType<typeof setTimeout> | null = null

  const begin = () => {
    pending += 1
    if (pending === 1) {
      timer = setTimeout(() => {
        visible.value = true
      }, SHOW_DELAY_MS)
    }
  }

  const end = () => {
    pending = Math.max(0, pending - 1)
    if (pending === 0) {
      if (timer) clearTimeout(timer)
      timer = null
      visible.value = false
    }
  }

  return { visible, begin, end }
})
