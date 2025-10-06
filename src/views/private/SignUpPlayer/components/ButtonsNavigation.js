import { AntDesign } from '@expo/vector-icons'
import { TouchableOpacity, View } from 'react-native'

export const ButtonsNavigation = ({ ...props }) => {
    const { styles, onPrev, isFirstStep, onFinish, isLastStep } = props
    return (
        <View style={styles.navigation}>
            <TouchableOpacity onPress={onPrev}>
                <AntDesign
                    name='leftcircleo'
                    size={48}
                    color={isFirstStep ? 'gray' : 'green'}
                    disable={isFirstStep}
                />
            </TouchableOpacity>
            <TouchableOpacity onPress={onFinish}>
                {isLastStep ? (
                    <AntDesign
                        name='checkcircleo'
                        color='black'
                        style={styles.icon}
                    />
                ) : (
                    <AntDesign
                        name='rightcircleo'
                        color='black'
                        style={styles.icon}
                    />
                )}
            </TouchableOpacity>
        </View>
    )
}
