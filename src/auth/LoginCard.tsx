import LoginForm from "./LoginForm"

export default function LoginCard() {
    return (
        <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-sm">
            <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-lg bg-blue-100 text-blue-600">
                💼
            </div>

            <h1 className="text-center text-lg font-semibold">Welcome back</h1>
            <p className="mt-1 text-center text-sm text-slate-600">
                Sign in to continue your learning journey
            </p>

            <LoginForm />
        </div>
    )
}
