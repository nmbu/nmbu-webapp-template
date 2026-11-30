import React from "react"

interface FormRowProps {
  children: React.ReactNode
}

export default function FormRow({ children }: FormRowProps) {
  return <div className="grid grid-cols-1 gap-4 md:grid-cols-2">{children}</div>
}
