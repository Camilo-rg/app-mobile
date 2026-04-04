import { View } from 'react-native'

import { Loading } from '../../Loading/Loading'
import SelectItems from '../../SelectItems'

import api from '../../../api'
import { useQuery } from '../../../hooks/useQuery'
import { DataStep2 } from '../../../views/private/SignUpPlayer/mock'

import { styles } from './styles'
import MunicipalityAutocomplete from '../../MunicipalityAutocomplete/MunicipalityAutocomplete'

export const StepTwo = ({
  values,
  errors = {},
  touched,
  setFieldValue,
  setFieldTouched = false,
}) => {
  const { data: municipalities, loading } = useQuery({
    functionFetch: api.location.getMunicipalities,
  })
  //console.log('Municipio ejemplo:', municipalities?.payload?.[0])
  if (loading) return <Loading loading={loading} />

  const renderStepTwo = styles => {
    return (
      <>
        <SelectItems
          name='municipality'
          keyTranslation='subTitle'
          title='municipality'
          value={values.municipality}
          setFieldValue={setFieldValue}
          data={municipalities?.payload}
          setFieldTouched={setFieldTouched}
          hasError={touched['municipality'] && errors['municipality']}
          errorMessage={errors['municipality']}
        />

        {DataStep2?.map(({ name, data }) => {
          const hasError = touched[name] && errors[name]

          return (
            <View key={name}>
              <SelectItems
                name={name}
                data={data}
                title={name}
                keyTranslation='subTitle'
                styles={styles}
                hasError={hasError}
                value={values[name]}
                setFieldValue={setFieldValue}
                setFieldTouched={setFieldTouched}
              />
            </View>
          )
        })}
      </>
    )
  }

  return <View style={styles.container}>{renderStepTwo(styles)}</View>
}

export default StepTwo
