import * as React from "react"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Eye, EyeOff, Loader2 } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { getAxiosMessage, useLogin } from "@/services/apis/Auth/login/mutation"

type FormValues = {
  email: string
  password: string
  remember: boolean
}


export default function LoginForm() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = React.useState(false)
  const [localError, setLocalError] = React.useState<string | null>(null)
  const login = useLogin()
  const {
    register,
    handleSubmit,
    resetField,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    mode: "onSubmit",
    defaultValues: { email: "", password: "", remember: false },
  })
  const clearErrorsOnInput = React.useCallback(() => {
    if (localError) setLocalError(null);
    login.reset?.()
  }, [localError, login])
  const onSubmit = handleSubmit(async (values) => {
    setLocalError(null)
    try {
      await login.mutateAsync({
        email: values.email.trim(),
        password: values.password,
      })
      resetField("password")
      navigate("/app/profile", { replace: true })
    } catch (e) {
      setLocalError(getAxiosMessage(e))
    }
  })
  const isLoading = login.isPending || isSubmitting
  const serverError = login.error ? getAxiosMessage(login.error) : null
  const errorText = localError ?? serverError

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-4">
      <div className="space-y-1">
        <Label htmlFor="email" className="text-sm font-medium">
          Email
        </Label>
        <Input
          id="email"
          type="email"
          placeholder="Enter your email"
          autoComplete="email"
          className={cn(
            "mt-1 w-full bg-slate-100",
            errors.email && "border-destructive focus-visible:ring-destructive"
          )}
          {...register("email", {
            onChange: clearErrorsOnInput,
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Please enter a valid email",
            },
          })}
        />
        {errors.email?.message && (
          <p className="text-xs text-destructive">{errors.email.message}</p>
        )}
      </div>
      <div className="space-y-1">
        <Label htmlFor="password" className="text-sm font-medium">
          Password
        </Label>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            autoComplete="current-password"
            className={cn(
              "mt-1 w-full bg-slate-100 pr-10",
              errors.password && "border-destructive focus-visible:ring-destructive"
            )}
            {...register("password", {
              onChange: clearErrorsOnInput,
              required: "Password is required",
              minLength: { value: 6, message: "Min length is 6 characters" },
            })}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-600 hover:text-slate-900"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        {errors.password?.message && (
          <p className="text-xs text-destructive">{errors.password.message}</p>
        )}
      </div>
      <a href="/forgot-password" className="text-blue-600 hover:underline">
        Forgot password?
      </a>
      {errorText && (
        <div className="mt-3 rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
          {errorText}
        </div>
      )}
      <Button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700"
        disabled={isLoading}
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            Logging in...
          </span>
        ) : (
          "Login"
        )}
      </Button>
      <p className="text-center text-sm text-slate-600">
        Don&apos;t have an account?
        <a href="/register" className="ml-1 text-blue-600 hover:underline">
          Register now
        </a>
      </p>
    </form>
  )
}
