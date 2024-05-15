import { TouchableOpacity, Text, StyleSheet } from "react-native";


export default function Boton({preciona, text='Boton'}) {
    return (
        <>
        <TouchableOpacity style={styles.btn} onPress={preciona}>
            <Text style={styles.text}>{text}</Text>
        </TouchableOpacity>
        </>
    );
}

const styles = StyleSheet.create ({
    btn: {
        backgroundColor: 'blue',
        color: 'white',
        padding: 15,
        margin: 10,
        borderRadius: 10,
    },
    text: {
        color:'white',
        fontSize: 20,
    }

});