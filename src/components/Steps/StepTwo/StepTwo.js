import { View } from 'react-native'
import SelectItems from '../../SelectItems'
import { DataStep2 } from '../../../views/public/SignPlayer/mock'
import { ErrorMessages } from '../../ErrorMessage/ErrorMessage'

import { styles } from './styles'

export const StepTwo = ({
    values,
    errors = {},
    touched,
    setFieldValue,
    setFieldTouched = false,
}) => {
    const renderStepTwo = () =>
        DataStep2?.map(({ name, data, label }) => {
            const hasError = touched[name] && errors[name]
            return (
                <View key={name}>
                    <SelectItems
                        name={name}
                        data={data}
                        title={label}
                        styles={styles}
                        value={values[name]}
                        setFieldValue={setFieldValue}
                        setFieldTouched={setFieldTouched}
                    />

                    <ErrorMessages style={styles.error} message={hasError} />
                </View>
            )
        })

    return <View>{renderStepTwo()}</View>
}

export default StepTwo
