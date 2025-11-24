import { useFormik } from 'formik'
import { useDispatch } from 'react-redux'
import {
  TextInput,
  TouchableOpacity,
  View,
  Text,
  StatusBar,
  Linking,
  ActivityIndicator,
  Button,
} from 'react-native'

import { ErrorMessages } from '../../../components/ErrorMessage'
import { ImgBackground } from '../../../components/ImgBackground/ImgBackground'

import useIntl from '../../../hooks/useIntl'
import { LoginSchema } from './Login.validation'
import avatar from '../../../assets/logo-login.png'
import { login } from '../../../services/Auth/auth.slice'
import { RP } from '../../../utils/constants/routes.constants'
import {
  errorNotification,
  infoNotification,
} from '../../../utils/notifications/notification.action'

import { styles } from './styles'
import { useQuery } from '../../../hooks/useQuery'
import api from '../../../api'
import { useEffect, useState } from 'react'
import NetInfo from '@react-native-community/netinfo'

const Login = () => {
  const dispatch = useDispatch()
  const { formatMessage } = useIntl()
  const [ip, setIp] = useState()

  const handleClickNoAccount = async () => {
    try {
      const supported = await Linking.canOpenURL(RP.signup)

      if (!supported) infoNotification()

      await Linking.openURL(RP.signup)
    } catch (error) {
      errorNotification(error)
    }
  }

  useEffect(() => {
    const fetchIP = async () => {
      const state = await NetInfo.fetch()
      const ip2 = state.details?.ipAddress || 'No disponible'
      setIp(ip2)
    }
    fetchIP()
  }, [])

  const { data, loading, error, refetch } = useQuery({
    functionFetch: api.auth.test,
  })

  /*  const loading = false,
    data = [],
    refetch = null */
  //console.log('Error: ', error)
  const handleFinish = values => dispatch(login({ ...values }))

  const { handleChange, values, errors, handleSubmit } = useFormik({
    initialValues: { username: '', password: '' },
    validationSchema: LoginSchema,
    onSubmit: values => handleFinish(values),
  })

  return loading ? (
    <ActivityIndicator />
  ) : (
    <ImgBackground title={formatMessage({ id: 'title.signIn' })} avatar={avatar}>
      <View style={styles.loginContainer}>
        {/* {data && <Text>{JSON.stringify(data)}</Text>}
        <Button title='Refetch' onPress={refetch} /> */}
        <Text>Direcion IP: {ip}</Text>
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

          <View style={[styles.loginInput, errors.username && styles.errorInput]}>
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
            <TouchableOpacity style={styles.loginButton} onPress={handleSubmit}>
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
    </ImgBackground>
  )
}

export default Login
