import { useState, useCallback } from 'react'
import type { FormData, FormErrors, FormField, TouchedFields } from '../types/form.types'
import {
  validateEmail,
  validatePassword,
  validateConfirmPassword,
  validateForm,
  isFormValid as checkFormValid
} from '../utils/validation'

export const useFormValidation = (initialData: FormData = {
  email: '',
  password: '',
  confirmPassword: ''
}) => {
  const [formData, setFormData] = useState<FormData>(initialData)
  const [errors, setErrors] = useState<FormErrors>({
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [touched, setTouched] = useState<TouchedFields>({
    email: false,
    password: false,
    confirmPassword: false
  })

  const updateField = useCallback((field: FormField, value: string) => {
    setFormData(prev => {
      const newData = { ...prev, [field]: value }
      
      // Если изменился пароль и поле подтверждения уже было тронуто, перевалидируем его
      if (field === 'password' && touched.confirmPassword && prev.confirmPassword) {
        setErrors(prevErrors => ({
          ...prevErrors,
          confirmPassword: validateConfirmPassword(prev.confirmPassword, value)
        }))
      }
      
      return newData
    })
  }, [touched.confirmPassword])

  const validateField = useCallback((field: FormField) => {
    let error = ''
    
    if (field === 'email') {
      error = validateEmail(formData.email)
    } else if (field === 'password') {
      error = validatePassword(formData.password)
      // Если изменился пароль, нужно перепроверить подтверждение
      if (touched.confirmPassword && formData.confirmPassword) {
        setErrors(prev => ({
          ...prev,
          password: error,
          confirmPassword: validateConfirmPassword(formData.confirmPassword, formData.password)
        }))
        return
      }
    } else if (field === 'confirmPassword') {
      error = validateConfirmPassword(formData.confirmPassword, formData.password)
    }

    setErrors(prev => ({ ...prev, [field]: error }))
  }, [formData, touched.confirmPassword])

  const handleBlur = useCallback((field: FormField) => {
    setTouched(prev => ({ ...prev, [field]: true }))
    validateField(field)
  }, [validateField])

  const validate = useCallback((): boolean => {
    const newErrors = validateForm(formData)
    setErrors(newErrors)
    // При отправке формы помечаем все поля как тронутые, чтобы показать все ошибки
    setTouched({
      email: true,
      password: true,
      confirmPassword: true
    })
    return !newErrors.email && !newErrors.password && !newErrors.confirmPassword
  }, [formData])

  // Показываем ошибки только для тронутых полей
  const displayErrors: FormErrors = {
    email: touched.email ? errors.email : '',
    password: touched.password ? errors.password : '',
    confirmPassword: touched.confirmPassword ? errors.confirmPassword : ''
  }

  const isValid = checkFormValid(formData, errors)

  const reset = useCallback(() => {
    setFormData(initialData)
    setErrors({
      email: '',
      password: '',
      confirmPassword: ''
    })
    setTouched({
      email: false,
      password: false,
      confirmPassword: false
    })
  }, [initialData])

  return {
    formData,
    errors: displayErrors,
    updateField,
    handleBlur,
    validate,
    isValid,
    reset
  }
}

