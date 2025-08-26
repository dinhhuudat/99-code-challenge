import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, Button } from "../atoms"
import { FormField } from "../molecules"
import { User, Mail, Phone, MapPin } from "lucide-react"
import { cn } from "@/lib/utils"

export interface UserProfileProps {
  user?: {
    name: string
    email: string
    phone?: string
    location?: string
    avatar?: string
  }
  editable?: boolean
  onSave?: (userData: any) => void
  className?: string
}

const UserProfile = React.forwardRef<HTMLDivElement, UserProfileProps>(
  ({ user, editable = false, onSave, className }, ref) => {
    const [isEditing, setIsEditing] = React.useState(false)
    const [formData, setFormData] = React.useState(user || {
      name: "",
      email: "",
      phone: "",
      location: ""
    })

    const handleSave = () => {
      onSave?.(formData)
      setIsEditing(false)
    }

    const handleCancel = () => {
      setFormData(user || { name: "", email: "", phone: "", location: "" })
      setIsEditing(false)
    }

    return (
      <Card ref={ref} className={cn("w-full max-w-md", className)}>
        <CardHeader>
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
              {user?.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full object-cover" />
              ) : (
                <User className="w-8 h-8 text-gray-500" />
              )}
            </div>
            <div className="flex-1">
              <CardTitle>{isEditing ? "Edit Profile" : user?.name || "User Profile"}</CardTitle>
              <CardDescription>
                {isEditing ? "Update your information" : "User information"}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {isEditing ? (
            <>
              <FormField
                label="Name"
                id="name"
                inputProps={{
                  value: formData.name,
                  onChange: (e) => setFormData({ ...formData, name: e.target.value })
                }}
              />
              <FormField
                label="Email"
                id="email"
                inputProps={{
                  type: "email",
                  value: formData.email,
                  onChange: (e) => setFormData({ ...formData, email: e.target.value })
                }}
              />
              <FormField
                label="Phone"
                id="phone"
                inputProps={{
                  value: formData.phone || "",
                  onChange: (e) => setFormData({ ...formData, phone: e.target.value })
                }}
              />
              <FormField
                label="Location"
                id="location"
                inputProps={{
                  value: formData.location || "",
                  onChange: (e) => setFormData({ ...formData, location: e.target.value })
                }}
              />
              <div className="flex space-x-2 pt-4">
                <Button onClick={handleSave} className="flex-1">
                  Save Changes
                </Button>
                <Button variant="outline" onClick={handleCancel} className="flex-1">
                  Cancel
                </Button>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-gray-500" />
                  <span className="text-sm">{user?.email || "No email provided"}</span>
                </div>
                {user?.phone && (
                  <div className="flex items-center space-x-3">
                    <Phone className="w-4 h-4 text-gray-500" />
                    <span className="text-sm">{user.phone}</span>
                  </div>
                )}
                {user?.location && (
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span className="text-sm">{user.location}</span>
                  </div>
                )}
              </div>
              {editable && (
                <Button onClick={() => setIsEditing(true)} className="w-full mt-4">
                  Edit Profile
                </Button>
              )}
            </>
          )}
        </CardContent>
      </Card>
    )
  }
)
UserProfile.displayName = "UserProfile"

export { UserProfile }