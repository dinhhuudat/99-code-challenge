import * as React from "react"
import { Input, Label } from "../../atoms"
import { cn } from "@/lib/utils"
import type { FormFieldProps } from './FormField.types'

const FormField = React.forwardRef<HTMLInputElement, FormFieldProps>(
  ({ label, id, error, className, inputProps, ...props }, ref) => {
    return (
      <div className={cn("space-y-2", className)}>
        <Label htmlFor={id}>{label}</Label>
        <Input
          id={id}
          ref={ref}
          className={cn(error && "border-red-500 focus-visible:ring-red-500")}
          {...inputProps}
          {...props}
        />
        {error && (
          <p className="text-sm text-red-500">{error}</p>
        )}
      </div>
    )
  }
)
FormField.displayName = "FormField"

export { FormField }