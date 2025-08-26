import * as React from "react"
import { Input, Button } from "../../atoms"
import { Search } from "lucide-react"
import { cn } from "@/lib/utils"
import type { SearchBarProps } from './SearchBar.types'

const SearchBar = React.forwardRef<HTMLDivElement, SearchBarProps>(
  ({ placeholder = "Search...", onSearch, className }, ref) => {
    const [query, setQuery] = React.useState("")

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault()
      onSearch?.(query)
    }

    return (
      <div ref={ref} className={cn("flex w-full max-w-sm items-center space-x-2", className)}>
        <form onSubmit={handleSubmit} className="flex w-full space-x-2">
          <Input
            type="text"
            placeholder={placeholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1"
          />
          <Button type="submit" size="sm">
            <Search className="h-4 w-4" />
          </Button>
        </form>
      </div>
    )
  }
)
SearchBar.displayName = "SearchBar"

export { SearchBar }