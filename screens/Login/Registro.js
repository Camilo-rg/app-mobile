import React, { useState } from 'react'
import {
    Text,
    View,
    StyleSheet,
    Image,
    TextInput,
    TouchableOpacity,
    Button,
} from 'react-native'
import { Formik } from 'formik'
import { useMutation } from '../../src/hooks/useMutation'
import { useDispatch } from 'react-redux'
import { login } from '../../src/services/Auth/auth.slice'

const Registro = ({ navigation }) => {
    const dispatch = useDispatch()
    const onFinish = values => {
        dispatch(login({ ...values, device: 'Mobile' }))
        console.log(values)
    }

    return (
        <Formik initialValues={{ email: '', contrasena: '' }} onSubmit={onFinish}>
            {({ handleChange, handleBlur, handleSubmit, values }) => (
                <View style={styles.container}>
                    <View>
                        <Image
                            source={require('../../assets/icoRegistro.png')}
                            style={styles.profile}
                        />
                    </View>
                    <View style={styles.tarjeta}>
                        <TextInput
                            onChangeText={handleChange('email')}
                            onBlur={handleBlur('email')}
                            placeholder='correo@mail.com'
                            value={values.email}
                            style={styles.cajaTexto}
                        />
                        <TextInput
                            onChangeText={handleChange('contrasena')}
                            onBlur={handleBlur('contrasena')}
                            placeholder='contrasena'
                            value={values.contrasena}
                            style={styles.cajaTexto}
                        />
                        <View style={styles.contenedorBoton}>
                            <TouchableOpacity
                                style={styles.cajaBoton}
                                onPress={handleSubmit}
                            >
                                <Text style={styles.TextoBoton}>
                                    Registrar ahora
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            )}
        </Formik>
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
        paddingHorizontal: 15,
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

{
    /* <View style={styles.container}>
            <View>
                <Image
                    source={require('../../assets/icoRegistro.png')}
                    style={styles.profile}
                />
            </View>
            <View style={styles.tarjeta}>
                <Text>Correo electronico: </Text>
                <View style={styles.cajaTexto}>
                    <TextInput
                        placeholder='correo@mail.com'
                        style={{ paddingHorizontal: 15 }}
                    />
                </View>
                <Text>Constraseña: </Text>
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
                            navigation.navigate('Login')
                        }}
                    >
                        <Text style={styles.TextoBoton}>Registrar ahora</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View> */
}

export default Registro
