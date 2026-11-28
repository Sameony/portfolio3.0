import { useEffect, useRef, useState } from 'react'

export function useCopy(resetAfter = 1600) {
  const [copied, setCopied] = useState<string | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>()

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      return
    }
    setCopied(value)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(null), resetAfter)
  }

  return { copied, copy }
}
