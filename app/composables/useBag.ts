export interface BagLine {
  handle: string
  variantId: string
  title: string
  variantTitle: string
  image: string | null
  price: number
  quantity: number
}

const BAG_STORAGE_NAME = 'lensharz-bag-v1'

/** The shopping bag, kept in this browser only. Orders are sent on WhatsApp, so nothing is stored on a server. */
export const useBag = () => {
  const lines = useState<BagLine[]>('bag', () => [])
  const loaded = useState('bag-loaded', () => false)

  if (import.meta.client && !loaded.value) {
    loaded.value = true
    try {
      const saved = JSON.parse(localStorage.getItem(BAG_STORAGE_NAME) ?? '[]')
      if (Array.isArray(saved)) lines.value = saved.slice(0, 20)
    } catch {
      lines.value = []
    }
  }

  const save = () => {
    try {
      localStorage.setItem(BAG_STORAGE_NAME, JSON.stringify(lines.value))
    } catch {
      // private browsing: the bag still works until the page closes
    }
  }

  const add = (line: Omit<BagLine, 'quantity'>, quantity = 1) => {
    const existing = lines.value.find(l => l.variantId === line.variantId)
    if (existing) existing.quantity = Math.min(20, existing.quantity + quantity)
    else lines.value.push({ ...line, quantity })
    save()
  }
  const setQuantity = (variantId: string, quantity: number) => {
    const line = lines.value.find(l => l.variantId === variantId)
    if (!line) return
    if (quantity <= 0) lines.value = lines.value.filter(l => l.variantId !== variantId)
    else line.quantity = Math.min(20, quantity)
    save()
  }
  const clear = () => {
    lines.value = []
    save()
  }

  const count = computed(() => lines.value.reduce((n, l) => n + l.quantity, 0))
  const total = computed(() => lines.value.reduce((n, l) => n + l.price * l.quantity, 0))

  return { lines, add, setQuantity, clear, count, total }
}
