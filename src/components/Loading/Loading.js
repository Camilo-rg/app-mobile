import { View, ActivityIndicator, StyleSheet } from 'react-native'

export const Loading = () => (
  <View style={styles.overlay}>
    <View style={styles.container}>
      <ActivityIndicator size='large' color='#00ff00' />
    </View>
  </View>
)

const styles = StyleSheet.create({
  overlay: {
    // Esto hace que ocupe TODA la pantalla
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.61)', // Fondo oscuro semi-transparente
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999, // Un número alto para asegurar que esté arriba
    elevation: 10, // Necesario para Android
  },
  container: {
    padding: 20,
    backgroundColor: 'transparent',
    borderRadius: 20,
    /* shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5, */
  },
})
