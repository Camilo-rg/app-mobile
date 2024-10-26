import React, { useState, useEffect } from 'react'
import {
    Text,
    View,
    StyleSheet,
    Image,
    TextInput,
    TouchableOpacity,
} from 'react-native'

const Login = ({ navigation }) => {
    return (
        <View style={styles.container}>
            <View>
                <Image
                    source={require('../../../assets/logo-login.png')}
                    style={styles.profile}
                />
            </View>
            <View style={styles.tarjeta}>
                <View style={styles.cajaTexto}>
                    <TextInput
                        placeholder='correo@email.com'
                        style={{ paddingHorizontal: 15 }}
                    />
                </View>
                <View style={styles.cajaTexto}>
                    <TextInput
                        placeholder='constraseña'
                        style={{ paddingHorizontal: 15 }}
                        secureTextEntry={true}
                    />
                </View>
                <View style={styles.contenedorBoton}>
                    <TouchableOpacity
                        style={styles.cajaBoton}
                        onPress={() => {
                            navigation.navigate('RegistroJugador')
                        }}
                    >
                        <Text style={styles.TextoBoton}>Ingresar</Text>
                    </TouchableOpacity>
                    <Text style={{ paddingVertical: 15 }}>No tiene cuenta?</Text>
                    <TouchableOpacity
                        onPress={() => {
                            navigation.navigate('Registro')
                        }}
                    >
                        <Text style={styles.TextoRegistro}>Registrar</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    profile: {
        width: 100,
        height: 100,
        borderRadius: 30,
    },
    tarjeta: {
        margin: 20,
        backgroundColor: 'white',
        borderRadius: 20,
        width: '90%',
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
    cajaTexto: {
        paddingVertical: 20,
        backgroundColor: '#CCCCCC40',
        borderRadius: 30,
        marginVertical: 10,
    },
    contenedorBoton: {
        alignItems: 'center',
    },
    cajaBoton: {
        backgroundColor: '#525FE1',
        borderRadius: 30,
        paddingVertical: 10,
        width: 150,
        marginTop: 20,
    },
    TextoBoton: {
        textAlign: 'center',
        color: 'white',
        fontSize: 20,
    },
    TextoRegistro: {
        color: '#525FE1',
        marginTop: 10,
        textDecorationLine: 'underline',
        textAlign: 'center',
    },
})
export default Login
