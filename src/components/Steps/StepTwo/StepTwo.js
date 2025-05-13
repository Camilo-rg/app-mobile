import { View } from 'react-native'
import SelectItems from '../../SelectItems'
import { DataStep2 } from '../../../views/public/SignUpPlayer/mock'
import { ErrorMessages } from '../../ErrorMessage/ErrorMessage'

import { styles } from './styles'
import { useQuery } from '../../../hooks/useQuery'
import api from '../../../api'
import Loading from '../../Loading/Loading'

export const StepTwo = ({
    values,
    errors = {},
    touched,
    setFieldValue,
    setFieldTouched = false,
}) => {
    const { data: departments, loading } = useQuery({
        functionFetch: api.location.getDepartments,
    })
    const { data: municipalities } = useQuery({
        functionFetch: api.location.getMunicipalities,
    })

    if (loading) return <Loading loading={loading} />
    const renderStepTwo = styles => {
        return (
            <>
                <SelectItems
                    title='Department'
                    data={departments?.payload}
                    setFieldValue={setFieldValue}
                    setFieldTouched={setFieldTouched}
                    name='department'
                    value={values.department}
                />
                <SelectItems
                    title='Municipality'
                    data={municipalities?.payload}
                    setFieldValue={setFieldValue}
                    setFieldTouched={setFieldTouched}
                    name='municipality'
                    value={values.municipality}
                />

                {DataStep2?.map(({ name, data, label }) => {
                    const hasError = touched[name] && errors[name]
                    return (
                        <View key={name}>
                            <SelectItems
                                name={name}
                                data={data}
                                title={label}
                                value={values[name]}
                                setFieldValue={setFieldValue}
                                setFieldTouched={setFieldTouched}
                            />

                            <ErrorMessages style={styles.error} message={hasError} />
                        </View>
                    )
                })}
            </>
        )
    }

    return <View style={styles.container}>{renderStepTwo(styles)}</View>
}

export default StepTwo
