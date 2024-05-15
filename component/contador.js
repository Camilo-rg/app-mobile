import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native"
import { StatusBar } from "expo-status-bar";
import Boton from "./boton";

const Contador = ({navigation}) => {
    const [contador, setContador] = useState(0);

    const aumentarConta = () => {
        const nuevoValor = contador + 1;
        setContador(nuevoValor);
    };

    return (
        <>
        <StatusBar style="auto"/>
        <ScrollView>
            <View style={styles.container}>
                <Text style={styles.txtlabelConta}>Crear contador</Text>
                <Text style={styles.txtContador}>
                    {contador}</Text>
                <Boton preciona={aumentarConta} text="incrementa 1"/>
                <Boton text="Volver a Flex" preciona={()=> navigation.navigate('Flex')}></Boton>
            </View>
            </ScrollView>
        </>
    )

}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    txtContador: {
        fontSize: 50,
    },
    txtlabelConta: {
        fontSize: 20,

    }
})

export default Contador;