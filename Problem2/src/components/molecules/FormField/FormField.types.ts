import * as React from 'react'

export interface FormFieldProps {
  label: string
  id: string
  error?: string
  className?: string
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>
}