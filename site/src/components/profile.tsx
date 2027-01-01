"use client"

import { useState } from "react"
import Link from "next/link"
import { Grid3x3, Heart } from "lucide-react"

import { LogoMark } from "@/components/logo"
import { NoLikes } from "@/components/no-likes"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { likedStyles, useLikes } from "@/lib/likes"
import { categories, feed, media, type Style } from "@/lib/styles"

function Grid({ items, liked, list }: { items: Style[]; liked: string[]; list?: "liked" }) {
  return (
    <ul className="grid grid-cols-3 gap-0.5 sm:grid-cols-4 sm:gap-x-3 sm:gap-y-5 lg:grid-cols-5">
      {items.map((style) => (
        <li key={style.id}>
          <Link href={`/feed/?${list ? `list=${list}&` : ""}v=${style.id}`} aria-label={`Watch ${style.name}`} className="group focus-visible:ring-ring relative flex flex-col gap-2 outline-none focus-visible:z-10 focus-visible:ring-2 sm:rounded-xl">
            <span className="bg-muted relative block aspect-3/4 overflow-hidden sm:rounded-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={media(style.id, "poster-vertical.jpg")} alt="" width={540} height={960} loading="lazy" decoding="async" className="size-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none" />
              {liked.includes(style.id) && (
                <span aria-hidden className="absolute right-1.5 bottom-1.5 rounded-full bg-black/50 p-1.5"><Heart className="size-3.5 fill-rose-500 text-rose-500" /></span>
              )}
            </span>
            <span className="truncate text-sm font-medium max-sm:hidden">{style.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

/** The page of Killitz Media: every video, and the ones you like. */
export function Profile() {
  const { liked, ready } = useLikes()
  const [tab, setTab] = useState("videos")
  const mine = likedStyles(liked)
  const facts = [[feed.length, "Videos"], [categories.length, "Business types"], [mine.length, "Liked"]] as const
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 pt-8 sm:gap-8 sm:px-6 sm:pt-14 sm:pb-20">
      <section className="flex flex-col items-center gap-5 px-4 text-center">
        <span className="bg-primary flex size-24 items-center justify-center rounded-full">
          <LogoMark className="size-14 text-white" />
        </span>
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight">Killitz Media</h1>
          <p className="text-muted-foreground text-sm text-balance">Ad videos with a prompt you can copy. Free and open source.</p>
        </div>
        <dl className="flex gap-8">
          {facts.map(([number, name]) => (
            <div key={name} className="flex flex-col-reverse items-center">
              <dt className="text-muted-foreground text-xs">{name}</dt>
              <dd className="text-lg font-semibold tabular-nums">{number}</dd>
            </div>
          ))}
        </dl>
        <div className="flex gap-2">
          <Button size="lg" nativeButton={false} render={<Link href="/feed/" />}>Watch For You</Button>
          <Button size="lg" variant="outline" nativeButton={false} render={<a href="https://github.com/DoutSophanha/killitz-media" target="_blank" rel="noopener noreferrer" />}>GitHub</Button>
        </div>
      </section>
      <Tabs value={tab} onValueChange={(value) => setTab(String(value))} className="gap-0">
        <TabsList variant="line" aria-label="Videos on this page" className="h-11! w-full border-b sm:mb-4">
          <TabsTrigger value="videos" className="after:bottom-[-4px]!"><Grid3x3 aria-hidden /> Videos</TabsTrigger>
          <TabsTrigger value="liked" className="after:bottom-[-4px]!"><Heart aria-hidden /> Liked</TabsTrigger>
        </TabsList>
        <TabsContent value="videos"><Grid items={feed} liked={liked} /></TabsContent>
        <TabsContent value="liked">
          {mine.length > 0 ? <Grid items={mine} liked={liked} list="liked" /> : ready && (
            <NoLikes className="min-h-64">
              <Button nativeButton={false} render={<Link href="/feed/" />}>Watch For You</Button>
            </NoLikes>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
