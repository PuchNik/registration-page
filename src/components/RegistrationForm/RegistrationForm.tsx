import { useEffect, useRef, type FormEvent } from 'react'
import { useFormValidation } from '../../hooks/useFormValidation.ts'
import { Input } from '../Input'
import { Button } from '../Button'
import './RegistrationForm.css'

export const RegistrationForm = () => {
  const { formData, errors, updateField, handleBlur, validate, isValid } = useFormValidation()
  const submitButtonRef = useRef<HTMLButtonElement>(null)

  // Автоматический фокус на кнопку, когда форма становится валидной
  useEffect(() => {
    if (isValid && submitButtonRef.current) {
      submitButtonRef.current.focus()
    }
  }, [isValid])

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (validate()) {
      console.log('Данные формы:', {
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword
      })
    }
  }

  return (
    <form className="registration-form" onSubmit={handleSubmit}>
      <Input
        id="email"
        type="email"
        label="Email"
        value={formData.email}
        onChange={(e) => updateField('email', e.target.value)}
        onBlur={() => handleBlur('email')}
        placeholder="example@mail.com"
        error={errors.email}
      />

      <Input
        id="password"
        type="password"
        label="Пароль"
        value={formData.password}
        onChange={(e) => updateField('password', e.target.value)}
        onBlur={() => handleBlur('password')}
        placeholder="Введите пароль"
        error={errors.password}
      />

      <Input
        id="confirmPassword"
        type="password"
        label="Повтор пароля"
        value={formData.confirmPassword}
        onChange={(e) => updateField('confirmPassword', e.target.value)}
        onBlur={() => handleBlur('confirmPassword')}
        placeholder="Повторите пароль"
        error={errors.confirmPassword}
      />

      <Button
        ref={submitButtonRef}
        type="submit"
        variant="primary"
        fullWidth
        disabled={!isValid}
      >
        Зарегистрироваться
      </Button>
    </form>
  )
}

