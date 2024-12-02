import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import Checkbox from 'expo-checkbox'

const RegistroJugador = ({ navigation }) => {
    const [nombre, setNombre] = useState('')
    const [edad, setEdad] = useState('')
    const [eres, setEres] = useState('')
    const [vives, setVives] = useState('')
    const [isLeerChecked, setLeerChecked] = useState(false)
    const [isEscriChecked, setEscriChecked] = useState(false)

    const handleRegistro = () => {
        console.log(`Jugador registrado: ${nombre}`)
        console.log(`Jugador registrado: ${edad}`)
        console.log(`Jugador registrado: ${vives}`)
        console.log(`Sabe leer?: ${isLeerChecked}`)
        console.log(`Sabe Escribir?: ${isEscriChecked}`)
        navigation.navigate('phases')
    }

    return (
        <View style={styles.container}>
            <Text style={styles.input}>Registro Jugador</Text>
            <View style={styles.tarjeta}>
                <Text>¿Cual es tu nombre?</Text>
                <View style={styles.cajaTexto}>
                    <TextInput
                        placeholder='Nombre del jugador'
                        value={nombre}
                        onChangeText={text => setNombre(text)}
                    />
                </View>
                <Text>¿Que edad tienes?</Text>
                <View style={styles.cajaTexto}>
                    <TextInput
                        placeholder='Edad del Jugador'
                        value={edad}
                        onChangeText={text => setEdad(text)}
                        keyboardType='numeric'
                    />
                </View>
                <Text>¿De donde eres?</Text>
                <View style={styles.cajaTexto}>
                    <TextInput
                        placeholder='Donde vives (Municipio)'
                        value={eres}
                        onChangeText={text => setEres(text)}
                    />
                </View>
                <Text>¿Con quien vives?</Text>
                <View style={styles.cajaTexto}>
                    <TextInput
                        placeholder='Nombre del acudiente'
                        value={vives}
                        onChangeText={text => setVives(text)}
                    />
                </View>
                <Text>¿Sabes leer o escribir?</Text>
                <View style={styles.section}>
                    <Checkbox
                        style={styles.checkbox}
                        value={isLeerChecked}
                        onValueChange={setLeerChecked}
                        color={isLeerChecked ? '#4630EB' : undefined}
                    />
                    <Text style={styles.paragraph}>¿Leer?</Text>
                    <Checkbox
                        style={styles.checkbox}
                        value={isEscriChecked}
                        onValueChange={setEscriChecked}
                        color={isEscriChecked ? '#4630EB' : undefined}
                    />
                    <Text style={styles.paragraph}>¿Escribir?</Text>
                </View>
            </View>

            <TouchableOpacity onPress={handleRegistro} style={styles.botonRegistro}>
                <Text style={styles.TextoBoton}>Registrar Jugador</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    botonRegistro: {
        backgroundColor: '#525FE1',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 30,
    },
    input: {
        fontFamily: 'sans-serif',
        fontWeight: 'bold',
        fontSize: 30,
        textShadowColor: 'rgba(0, 0, 0, 0.5)',
        textShadowOffset: { width: 3, height: 3 },
        textShadowRadius: 10,
    },
    TextoBoton: {
        textAlign: 'center',
        color: 'white',
        fontSize: 20,
    },
    cajaTexto: {
        paddingVertical: 5,
        paddingHorizontal: 25,
        backgroundColor: '#CCCCCC40',
        borderRadius: 30,
        marginVertical: 10,
        justifyContent: 'center',
        width: 250,
    },
    tarjeta: {
        alignItems: 'center',
        margin: 20,
        backgroundColor: 'white',
        borderRadius: 20,
        width: '70%',
        padding: 20,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    section: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    paragraph: {
        fontSize: 15,
    },
    checkbox: {
        margin: 8,
    },
})

export default RegistroJugador
