import * as React from "react"
import { Button } from "../atoms"
import { SearchBar } from "../molecules"
import { Code, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

export interface PageLayoutProps {
  children: React.ReactNode
  title?: string
  subtitle?: string
  showSearch?: boolean
  onSearch?: (query: string) => void
  headerActions?: React.ReactNode
  sidebar?: React.ReactNode
  className?: string
}

const PageLayout = React.forwardRef<HTMLDivElement, PageLayoutProps>(
  ({ 
    children, 
    title = "Application", 
    subtitle, 
    showSearch = false, 
    onSearch, 
    headerActions, 
    sidebar, 
    className 
  }, ref) => {
    const [sidebarOpen, setSidebarOpen] = React.useState(false)

    return (
      <div ref={ref} className={cn("min-h-screen bg-gray-50", className)}>
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-4">
                {sidebar && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="lg:hidden"
                  >
                    {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                  </Button>
                )}
                <div className="flex items-center space-x-2">
                  <Code className="w-8 h-8 text-blue-600" />
                  <div>
                    <h1 className="text-xl font-bold text-gray-900">{title}</h1>
                    {subtitle && (
                      <p className="text-sm text-gray-500">{subtitle}</p>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                {showSearch && (
                  <SearchBar 
                    onSearch={onSearch}
                    className="hidden sm:flex"
                  />
                )}
                {headerActions}
              </div>
            </div>
            
            {/* Mobile search */}
            {showSearch && (
              <div className="pb-4 sm:hidden">
                <SearchBar onSearch={onSearch} className="w-full" />
              </div>
            )}
          </div>
        </header>

        <div className="flex">
          {/* Sidebar */}
          {sidebar && (
            <>
              {/* Mobile sidebar overlay */}
              {sidebarOpen && (
                <div 
                  className="fixed inset-0 z-40 lg:hidden"
                  onClick={() => setSidebarOpen(false)}
                >
                  <div className="fixed inset-0 bg-gray-600 bg-opacity-75" />
                </div>
              )}
              
              {/* Sidebar */}
              <div className={cn(
                "fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
                sidebarOpen ? "translate-x-0" : "-translate-x-full"
              )}>
                <div className="flex flex-col h-full">
                  <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
                    <div className="flex-1 px-3 space-y-1">
                      {sidebar}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Main content */}
          <main className="flex-1 overflow-auto">
            <div className="py-6">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {children}
              </div>
            </div>
          </main>
        </div>
      </div>
    )
  }
)
PageLayout.displayName = "PageLayout"

export { PageLayout }