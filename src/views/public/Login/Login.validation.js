import * as Yup from 'yup'

export const LoginSchema = Yup.object().shape({
    username: Yup.string()
        .label('username')
        .min(2, 'Username must be at least 2 characters long')
        .max(45, 'Username must have a maximum of 45 characters.')
        .required('Username is required'),
    password: Yup.string()
        .label('password')
        .min(2, 'Password must be at least 2 characters long')
        .max(45, 'Password must have a maximum of 45 characters.')
        .required('Password is required'),
})
