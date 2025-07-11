import { useFormik } from 'formik'
import { useDispatch } from 'react-redux'
import {
    TextInput,
    TouchableOpacity,
    View,
    Image,
    Text,
    Button,
    StatusBar,
    Linking,
    Alert,
} from 'react-native'

import { ErrorMessages } from '../../../components/ErrorMessage'

import useIntl from '../../../hooks/useIntl'
import { LoginSchema } from './Login.validation'
import { login } from '../../../services/Auth/auth.slice'

import { styles } from './styles'
import { RP } from '../../../utils/constants/routes.constants'

const Login = () => {
    const dispatch = useDispatch()
    const { formatMessage } = useIntl()

    const handleClickNoAccount = async () => {
        try {
            const supported = await Linking.canOpenURL(RP.signup)

            if (supported) {
                const opened = await Linking.openURL(RP.signup)
            } else {
                console.log('La URL no es soportada por el dispositivo')
            }
        } catch (error) {
            Alert.alert(
                'Error',
                'No se pudo abrir el navegador. Por favor, intente nuevamente.'
            )
        }
    }

    const handleFinish = values => dispatch(login({ ...values }))

    const { handleChange, values, errors, handleSubmit } = useFormik({
        initialValues: { username: '', password: '' },
        validationSchema: LoginSchema,
        onSubmit: values => handleFinish(values),
    })

    return (
        <View style={styles.loginContainer}>
            <StatusBar hidden={true} />
            <View>
                <Image
                    source={require('../../../assets/logo-login.png')}
                    style={styles.loginLogo}
                />
            </View>

            <View style={styles.loginContent}>
                <View
                    style={[styles.loginInput, errors.username && styles.errorInput]}
                >
                    <TextInput
                        placeholder={formatMessage({ id: 'text.username' })}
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
                        placeholder={formatMessage({ id: 'text.password' })}
                        style={{ paddingHorizontal: 15 }}
                        onChangeText={handleChange('password')}
                        value={values.password}
                        secureTextEntry
                    />
                </View>
                {errors.password && <ErrorMessages message={errors.password} />}

                <View style={styles.loginContentButton}>
                    <Button
                        title={formatMessage({ id: 'button.login' })}
                        onPress={handleSubmit}
                        style={styles.loginButton}
                    />

                    <Text style={{ paddingVertical: 15 }}>
                        {formatMessage({ id: 'text.notAccount' })}
                    </Text>

                    <TouchableOpacity onPress={handleClickNoAccount}>
                        <Text style={styles.signup}>
                            {formatMessage({ id: 'button.signUp' })}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

export default Login
