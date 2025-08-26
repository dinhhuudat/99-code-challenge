import * as React from "react"
import { PageLayout } from "../templates"
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from "../atoms"

import { UserProfile, ExampleCard } from "../organisms"
import { BarChart3, Users, TrendingUp, Activity, Plus } from "lucide-react"
import { cn } from "@/lib/utils"

export interface DashboardProps {
  className?: string
}

const Dashboard = React.forwardRef<HTMLDivElement, DashboardProps>(
  ({ className }, ref) => {
    
    const mockUser = {
      name: "John Doe",
      email: "john.doe@example.com",
      phone: "+1 (555) 123-4567",
      location: "San Francisco, CA"
    }

    const stats = [
      {
        title: "Total Users",
        value: "2,543",
        change: "+12%",
        icon: Users,
        trend: "up"
      },
      {
        title: "Revenue",
        value: "$45,231",
        change: "+8%",
        icon: TrendingUp,
        trend: "up"
      },
      {
        title: "Active Sessions",
        value: "1,234",
        change: "-2%",
        icon: Activity,
        trend: "down"
      },
      {
        title: "Conversion Rate",
        value: "3.2%",
        change: "+0.5%",
        icon: BarChart3,
        trend: "up"
      }
    ]

    const handleSearch = (query: string) => {
      console.log("Searching for:", query)
    }

    const sidebar = (
      <nav className="space-y-2">
        <Button variant="ghost" className="w-full justify-start">
          <BarChart3 className="mr-2 h-4 w-4" />
          Dashboard
        </Button>
        <Button variant="ghost" className="w-full justify-start">
          <Users className="mr-2 h-4 w-4" />
          Users
        </Button>
        <Button variant="ghost" className="w-full justify-start">
          <Activity className="mr-2 h-4 w-4" />
          Analytics
        </Button>
      </nav>
    )

    const headerActions = (
      <Button>
        <Plus className="mr-2 h-4 w-4" />
        New Item
      </Button>
    )

    return (
      <PageLayout
        ref={ref}
        title="Dashboard"
        subtitle="Welcome back! Here's what's happening."
        showSearch
        onSearch={handleSearch}
        headerActions={headerActions}
        sidebar={sidebar}
        className={className}
      >
        <div className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <Card key={index}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      {stat.title}
                    </CardTitle>
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className={cn(
                      "text-xs",
                      stat.trend === "up" ? "text-green-600" : "text-red-600"
                    )}>
                      {stat.change} from last month
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Charts and Data */}
            <div className="lg:col-span-2 space-y-6">
              <ExampleCard />
              
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>
                    Latest updates and changes in your system
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[1, 2, 3].map((item) => (
                      <div key={item} className="flex items-center space-x-4">
                        <div className="w-2 h-2 bg-blue-500 rounded-full" />
                        <div className="flex-1">
                          <p className="text-sm font-medium">Activity {item}</p>
                          <p className="text-xs text-gray-500">2 minutes ago</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - User Profile */}
            <div className="space-y-6">
              <UserProfile 
                user={mockUser} 
                editable 
                onSave={(userData) => console.log("Saving user data:", userData)}
              />
              
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="outline" className="w-full justify-start">
                    <Plus className="mr-2 h-4 w-4" />
                    Add New User
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <BarChart3 className="mr-2 h-4 w-4" />
                    Generate Report
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Activity className="mr-2 h-4 w-4" />
                    View Analytics
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </PageLayout>
    )
  }
)
Dashboard.displayName = "Dashboard"

export { Dashboard }