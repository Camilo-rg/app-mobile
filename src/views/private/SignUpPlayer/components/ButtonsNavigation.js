import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons'
import { TouchableOpacity, View } from 'react-native'

export const ButtonsNavigation = ({
  styles,
  prevStep,
  isFirstStep,
  onFinish,
  isLastStep,
  isSubmitLoading,
}) => {
  const handleOnFinish = () => {
    if (isSubmitLoading) return
    return onFinish()
  }

  return (
    <View style={styles.navigation}>
      <TouchableOpacity onPress={prevStep} disabled={isFirstStep}>
        <MaterialDesignIcons
          name='chevron-left'
          size={48}
          color={isFirstStep ? 'gray' : 'green'}
          disable={isFirstStep}
        />
      </TouchableOpacity>
      <TouchableOpacity
        disabled={isSubmitLoading}
        activeOpacity={isSubmitLoading ? 1 : 0.2}
        onPress={handleOnFinish}
      >
        {isLastStep ? (
          <MaterialDesignIcons
            name='check-outline'
            color='black'
            style={[styles.icon, isSubmitLoading && styles.iconDisabled]}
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
}
