"use client"

import { useLayoutEffect } from "react"
import { useRouter } from "next/navigation"

/** On a phone the first page is For You. `/#styles` and `/?for=` still open the styles. Keep in step with the script in layout.tsx. */
export function PhoneStart() {
  const router = useRouter()
  useLayoutEffect(() => {
    if (!location.hash && !location.search && matchMedia("(max-width: 39.99rem)").matches) router.replace("/feed/")
  }, [router])
  return null
}
