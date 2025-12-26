import { useMutation } from "@tanstack/react-query"
type LoginPayload = {
  email: string
  password: string
}
type LoginResponse = {
  token: string
  user: {
    email: string
  }
}
export function getAxiosMessage(error: unknown): string {
  if (error instanceof Error) return error.message
  return "Something went wrong"
}

const USERS=[
  {
    email: "ahmedsayed732004@gmail.com",
    password: "P@ssword123",
    token:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIwMTkxYTRiNi1jNGZjLTc1MmUtOWQ5NS00MGIzMGZhN2E5YjYiLCJlbWFpbCI6InNheWVkNzMyMDA0NDQ0QGdtYWlsLmNvbSIsImdpdmVuX25hbWUiOiJDYXJlZXIgUGF0aCIsImZhbWlseV9uYW1lIjoiQWRtaW4iLCJqdGkiOiIwMTliNTgwYy03YTlhLTdmM2UtYWZlZi1iODU0NTQyZDQwYjgiLCJyb2xlcyI6WyJBZG1pbiJdLCJwZXJtaXNzaW9ucyI6W10sImV4cCI6MTc2NjcxMDU3MSwiaXNzIjoiU3VydmV5QmFza2V0QXBwIiwiYXVkIjoiU3VydmV5QmFza2V0QXBwIHVzZXJzIn0.szhw-djGAQSeqCt16V6CgHCTX2JOfFfPETK1P1JUHV0",
  },

]

async function login(payload: LoginPayload): Promise<LoginResponse> {
  await new Promise((res) => setTimeout(res, 800))

  const user = USERS.find(
    (u) =>
      u.email.toLowerCase() === payload.email.toLowerCase() &&
      u.password === payload.password
  )

  if (!user) throw new Error("Invalid email or password")

  localStorage.setItem("auth_token", user.token)
  localStorage.setItem("auth_user", JSON.stringify({ email: user.email }))

  return { token: user.token, user: { email: user.email } }
}

export function useLogin() {
  return useMutation<LoginResponse, Error, LoginPayload>({
    mutationKey: ["login"],
    mutationFn: login,
  })
}
