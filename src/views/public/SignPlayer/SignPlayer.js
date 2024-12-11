import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import Checkbox from 'expo-checkbox'
import Titles from '../../../components/Titles/Titles'
import { styles } from './styles'
export const SignPlayer = ({ navigation }) => {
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
            <Titles title='Registro Jugador' style={styles.title} />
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

export default SignPlayer
