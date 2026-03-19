import { Navigation } from '@/components/navigation'
import { LoginForm } from '@/components/login-form'

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <LoginForm />
    </main>
  )
}
