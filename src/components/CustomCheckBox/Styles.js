import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 10,
    },
    checkbox: {
        width: 20,
        height: 20,
        borderWidth: 1,
        borderColor: '#ccc',
        backgroundColor: '#fff',
        marginRight: 10,
    },
    checkedCheckbox: {
        backgroundColor: '#4caf50',
    },
    label: {
        fontSize: 16,
    },
})
