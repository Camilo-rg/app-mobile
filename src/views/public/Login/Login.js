import { useFormik } from 'formik'
import { useDispatch } from 'react-redux'
import {
  TextInput,
  TouchableOpacity,
  View,
  Text,
  StatusBar,
  Linking,
} from 'react-native'

import { ErrorMessages } from '../../../components/ErrorMessage'
import { ImgBackground } from '../../../components/ImgBackground/ImgBackground'

import useIntl from '../../../hooks/useIntl'
import { createLoginSchema } from './Login.validation'
import avatar from '../../../assets/logo-login.png'
import { login } from '../../../services/Auth/auth.slice'
import { RP } from '../../../utils/constants/routes.constants'
import {
  errorNotification,
  infoNotification,
} from '../../../utils/notifications/notification.action'

import { styles } from './styles'
import useAuth from '../../../hooks/useAuth'
import { Loading } from '../../../components/Loading/Loading'

const Login = () => {
  const dispatch = useDispatch()
  const { loading } = useAuth()
  const { formatMessage } = useIntl()

  const handleClickNoAccount = async () => {
    try {
      const supported = await Linking.canOpenURL(RP.signup)

      if (!supported) infoNotification()

      await Linking.openURL(RP.signup)
    } catch (error) {
      errorNotification(error)
    }
  }

  const handleFinish = values => {
    const processData = { ...values, username: values.username.trim() }
    return dispatch(login(processData))
  }

  const { handleChange, values, errors, handleSubmit } = useFormik({
    initialValues: { username: '', password: '' },
    validationSchema: createLoginSchema(formatMessage),
    onSubmit: values => handleFinish(values),
  })

  return (
    <ImgBackground title={formatMessage({ id: 'title.signIn' })} avatar={avatar}>
      <View style={styles.loginContainer}>
        <StatusBar hidden={true} />
        <View style={styles.loginContent}>
          <View style={[styles.loginInput, errors.username && styles.errorInput]}>
            <TextInput
              placeholder={formatMessage({ id: 'text.username' })}
              style={{ paddingHorizontal: 15, fontSize: 18 }}
              onChangeText={handleChange('username')}
              value={values.username}
            />
          </View>
          {errors.username && <ErrorMessages message={errors.username} />}

          <View style={[styles.loginInput, errors.password && styles.errorInput]}>
            <TextInput
              placeholder={formatMessage({ id: 'text.password' })}
              style={{ paddingHorizontal: 15, fontSize: 18 }}
              onChangeText={handleChange('password')}
              value={values.password}
              secureTextEntry
            />
          </View>
          {errors.password && <ErrorMessages message={errors.password} />}

          <View style={styles.loginContentButton}>
            <TouchableOpacity
              style={styles.loginButton}
              onPress={handleSubmit}
              disabled={loading}
            >
              <Text style={styles.loginButtonText}>
                {formatMessage({ id: 'button.login' })}
              </Text>
            </TouchableOpacity>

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
      {loading && <Loading />}
    </ImgBackground>
  )
}

export default Login
