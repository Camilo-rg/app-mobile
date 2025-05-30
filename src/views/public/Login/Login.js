import { useFormik } from 'formik'
import { useDispatch } from 'react-redux'
import { useNavigation } from '@react-navigation/native'
import {
  TextInput,
  TouchableOpacity,
  View,
  Text,
  Button,
  StatusBar,
} from 'react-native'

import { ErrorMessages } from '../../../components/ErrorMessage'

import useIntl from '../../../hooks/useIntl'
import { LoginSchema } from './Login.validation'
import { login } from '../../../services/Auth/auth.slice'

import { styles } from './styles'
import { ImgBackground } from '../../../components/ImgBackground/ImgBackground'
import avatar from '../../../assets/logo-login.png'

const Login = () => {
  const dispatch = useDispatch()
  const { navigate } = useNavigation()
  const { formatMessage } = useIntl()

  /* const handleClickNoAccount = () => navigation.navigate(RP.signup) */

  const handleFinish = values => dispatch(login({ ...values }))

  const { handleChange, values, errors, handleSubmit } = useFormik({
    initialValues: { username: '', password: '' },
    validationSchema: LoginSchema,
    onSubmit: values => handleFinish(values),
  })

  //console.log('img:', avatar)
  return (
    <ImgBackground title={formatMessage({ id: 'title.signIn' })} avatar={avatar}>
      <View style={styles.loginContainer}>
        <StatusBar hidden={true} />
        {/* <View>
          <Image
            source={require('../../../assets/logo-login.png')}
            style={styles.loginLogo}
          />
        </View> */}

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

            <TouchableOpacity>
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
