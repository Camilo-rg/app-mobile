import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons'
import { TouchableOpacity, View } from 'react-native'

export const ButtonsNavigation = ({
  styles,
  prevStep,
  isFirstStep,
  onFinish,
  isLastStep,
}) => (
  <View style={styles.navigation}>
    <TouchableOpacity onPress={prevStep}>
      <MaterialDesignIcons
        name='chevron-left'
        size={48}
        color={isFirstStep ? 'gray' : 'green'}
        disable={isFirstStep}
      />
    </TouchableOpacity>
    <TouchableOpacity onPress={onFinish}>
      {isLastStep ? (
        <MaterialDesignIcons
          name='check-outline'
          color='black'
          style={styles.icon}
        />
      ) : (
        <MaterialDesignIcons
          name='chevron-right'
          color='black'
          style={styles.icon}
        />
      )}
    </TouchableOpacity>
  </View>
)
