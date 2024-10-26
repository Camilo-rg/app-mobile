import * as Yup from 'yup'

export const LoginSchema = Yup.object().shape({
    username: Yup.string()
        .label('username')
        .min(2, 'Mínimo 2')
        .max(45, 'Máximo 45')
        .required('Required'),
    password: Yup.string()
        .min(2, 'Mínimo 2')
        .max(45, 'Máximo 45')
        .required('Required'),
})
