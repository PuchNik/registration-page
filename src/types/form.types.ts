export interface FormData {
  email: string
  password: string
  confirmPassword: string
}

export interface FormErrors {
  email: string
  confirmPassword: string
  password: string
}

export interface TouchedFields {
  email: boolean
  password: boolean
  confirmPassword: boolean
}

export type FormField = keyof FormData

