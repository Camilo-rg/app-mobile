import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

const RegistroJugador = ({ navigation }) => {

    const [nombre, setNombre] = useState('');
    const [edad, setEdad] = useState('');
    const [vives, setVives] = useState('');

    const handleRegistro = () => {
        console.log(`Jugador registrado: ${nombre}`);
        console.log(`Jugador registrado: ${edad}`);
        console.log(`Jugador registrado: ${vives}`);
        navigation.navigate('capi');
    };

    return (
        <View style={styles.container}>
            <Text>Registro Jugador</Text>
            <TextInput placeholder='Nombre del jugador'
                value={nombre}
                onChangeText={(text) => setNombre(text)}
                style={styles.input}
            />
            <TextInput placeholder='Edad del Jugador'
                value={edad}
                onChangeText={(text) => setEdad(text) }
                keyboardType='numeric'
                style={styles.input}
            />
            <TextInput placeholder='Donde vives (Municipio)'
                value={vives}
                onChangeText={(text) => setVives(text)}
                style={styles.input}
            />
            <TouchableOpacity onPress={handleRegistro} style={styles.botonRegistro}>
                <Text>Registrar Jugador</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    input: {
      width: 200,
      height: 40,
      borderWidth: 1,
      marginBottom: 20,
      paddingHorizontal: 10,
    },
    botonRegistro: {
      backgroundColor: '#525FE1',
      paddingVertical: 10,
      paddingHorizontal: 20,
      borderRadius: 5,
    },
});

export default RegistroJugador;