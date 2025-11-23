import type { FormData, FormErrors } from "../types/form.types";

export const validateEmail = (email: string): string => {
    if (!email.trim()) {
        return "Email обязателен для заполнения";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return "Пример корректного E-mail: example@gmail.com ";
    }
    return "";
};

export const validatePassword = (password: string): string => {
    if (!password) {
        return "Пароль обязателен для заполнения";
    }
    if (password.length < 6) {
        return "Пароль должен содержать минимум 6 символов";
    }
    if (!/[A-ZА-ЯЁ]/.test(password)) {
        return "Пароль должен содержать хотя бы одну заглавную букву";
    }
    if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) {
        return "Пароль должен содержать хотя бы один спецсимвол";
    }
    return "";
};

export const validateConfirmPassword = (
    confirmPassword: string,
    password: string
): string => {
    if (!confirmPassword) {
        return "Подтверждение пароля обязательно";
    }
    if (confirmPassword !== password) {
        return "Пароли не совпадают";
    }
    return "";
};

export const validateForm = (formData: FormData): FormErrors => {
    return {
        email: validateEmail(formData.email),
        password: validatePassword(formData.password),
        confirmPassword: validateConfirmPassword(
            formData.confirmPassword,
            formData.password
        ),
    };
};

export const isFormValid = (
    formData: FormData,
    errors: FormErrors
): boolean => {
    return (
        formData.email !== "" &&
        formData.password !== "" &&
        formData.confirmPassword !== "" &&
        !errors.email &&
        !errors.password &&
        !errors.confirmPassword
    );
};
