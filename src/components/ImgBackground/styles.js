import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
    headerContent: { padding: 20, alignItems: 'center' },
    container: { flex: 1, justifyContent: 'space-between' },
    name: { fontSize: 30, color: '#FFFFFF', fontFamily: 'Ocean' },
    header: { paddingTop: 4, backgroundColor: 'rgba(0, 191, 255, 0.8)' },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 63,
        borderWidth: 4,
        borderColor: 'white',
    },
})
