"use client"

import type React from "react"
import { useState } from "react"
import Input from "@/src/components/atoms/Input/Input"
import Button from "@/src/components/atoms/Button/Button"
import Alert from "@/src/components/atoms/Alert/Alert"
import { Lock, Mail } from "lucide-react"

interface LoginFormProps {
  onSubmit: (email: string, password: string) => Promise<void>
  error?: string
}

const LoginForm: React.FC<LoginFormProps> = ({ onSubmit, error }) => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [validationError, setValidationError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setValidationError("")

    // Basic validation
    if (!email || !password) {
      setValidationError("Please fill in all fields")
      return
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setValidationError("Please enter a valid email")
      return
    }

    setIsLoading(true)
    try {
      // TODO: Replace with actual API call to NodeJS + Express backend
      await onSubmit(email, password)
    } catch (err) {
      console.error("Login error:", err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {(error || validationError) && (
        <Alert variant="error" title="Error">
          {error || validationError}
        </Alert>
      )}

      <Input
        type="email"
        label="Email"
        placeholder="admin@market.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        icon={<Mail className="w-5 h-5" />}
        required
      />

      <Input
        type="password"
        label="Password"
        placeholder="Enter your password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        icon={<Lock className="w-5 h-5" />}
        required
      />

      <Button type="submit" variant="primary" size="lg" isLoading={isLoading} className="w-full">
        Sign In
      </Button>
    </form>
  )
}

export default LoginForm
