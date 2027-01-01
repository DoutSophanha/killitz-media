import type { Metadata } from "next"

import { Profile } from "@/components/profile"

export const metadata: Metadata = { title: "Profile", description: "Every Killitz Media video, and the ones you like." }

export default function ProfilePage() {
  return (
    <main>
      <Profile />
    </main>
  )
}
