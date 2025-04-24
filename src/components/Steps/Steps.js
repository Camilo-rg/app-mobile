import { View, Text } from 'react-native'

import { styles } from './styles'
export const Steps = ({ steps, currentStep }) => {
    const stepWidth = 100 / steps.length

    return (
        <View style={styles.container}>
            <View style={styles.track}>
                {steps.map((step, index) => (
                    <View
                        key={index}
                        style={[
                            styles.step,
                            {
                                width: `${stepWidth}%`,
                                backgroundColor:
                                    index < currentStep ? '#4CAF50' : '#E0E0E0',
                            },
                        ]}
                    />
                ))}
            </View>
            <View style={styles.circles}>
                {steps.map((step, index) => (
                    <View key={index} style={styles.circleContainer}>
                        <View
                            style={[
                                styles.circle,
                                {
                                    backgroundColor:
                                        index < currentStep ? '#4CAF50' : '#E0E0E0',
                                    borderColor:
                                        index === currentStep - 1
                                            ? '#FF9800'
                                            : '#4CAF50',
                                },
                            ]}
                        >
                            <Text style={styles.circleText}>{index + 1}</Text>
                        </View>
                        {/*    <Text style={styles.stepLabel}>{step}</Text> */}
                    </View>
                ))}
            </View>
        </View>
    )
}

export default Steps
