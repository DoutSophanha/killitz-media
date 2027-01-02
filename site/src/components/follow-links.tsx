import { BrandIcon } from "@/components/brand-icon"
import { Button } from "@/components/ui/button"
import { follow, repo } from "@/lib/social"

/** Instagram and X first, then the code. */
export function FollowLinks({ code = true }: { code?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2">
      {follow.map(({ name, url }) => (
        <Button key={name} nativeButton={false} variant="outline" render={<a href={url} target="_blank" rel="noopener noreferrer" />}>
          <BrandIcon name={name} /> {name}
        </Button>
      ))}
      {code && (
        <Button nativeButton={false} variant="outline" render={<a href={repo.url} target="_blank" rel="noopener noreferrer" />}>
          <BrandIcon name="GitHub" /> Star on GitHub
        </Button>
      )}
    </div>
  )
}
