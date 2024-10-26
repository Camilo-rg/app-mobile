import { useFormik } from 'formik'
import { useDispatch } from 'react-redux'
import { useLinkTo } from '@react-navigation/native'
import { TextInput, TouchableOpacity, View, Image, Text, Button } from 'react-native'

import { ErrorMessages } from '../../../component/ErrorMessage'

import useAuth from '../../../hooks/useAuth'
import useIntl from '../../../hooks/useIntl'
import { LoginSchema } from './Login.validation'
import { login } from '../../../services/Auth/auth.slice'

import { styles } from './styles'

const Login = () => {
    const dispatch = useDispatch()
    const navigation = useLinkTo()
    const { formatMessage } = useIntl()
    const { authentication } = useAuth()

    const handleFinish = values => {
        console.log('hey')
        dispatch(login({ ...values }))
        if (authentication) navigation('/capi')
    }

    const { handleChange, values, errors, handleSubmit } = useFormik({
        initialValues: { username: '', password: '' },
        validationSchema: LoginSchema,
        onSubmit: values => handleFinish(values),
    })

    const handleClickNoAccount = () => navigation('Registro')

    return (
        <View style={styles.loginContainer}>
            <View>
                <Image
                    source={require('../../../../assets/logo-login.png')}
                    style={styles.loginLogo}
                />
            </View>

            <View style={styles.loginContent}>
                <View
                    style={[styles.loginInput, errors.username && styles.errorInput]}
                >
                    <TextInput
                        placeholder={formatMessage({ id: 'username' })}
                        style={{ paddingHorizontal: 15 }}
                        onChangeText={handleChange('username')}
                        value={values.username}
                    />
                </View>
                {errors.username && <ErrorMessages message={errors.username} />}

                <View
                    style={[styles.loginInput, errors.username && styles.errorInput]}
                >
                    <TextInput
                        placeholder={formatMessage({ id: 'password' })}
                        style={{ paddingHorizontal: 15 }}
                        onChangeText={handleChange('password')}
                        value={values.password}
                        secureTextEntry
                    />
                </View>
                {errors.password && <ErrorMessages message={errors.password} />}

                <View style={styles.loginContentButton}>
                    <Button
                        title={formatMessage({ id: 'login' })}
                        onPress={handleSubmit}
                        style={styles.loginButton}
                    />

                    <Text style={{ paddingVertical: 15 }}>
                        {formatMessage({ id: 'noAccount' })}
                    </Text>

                    <TouchableOpacity onPress={handleClickNoAccount}>
                        <Text style={styles.signup}>
                            {formatMessage({ id: 'signup' })}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

export default Login
