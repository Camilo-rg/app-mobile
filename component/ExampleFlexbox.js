import React from "react";
import { StyleSheet, View, Text, ScrollView } from "react-native";
import Boton from "./boton";

const ExampleFlexbox = ({ navigation }) => {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerText}>Encabezado</Text>
            </View>
            <View style={styles.content}>
                <Text style={styles.contentText}>Contenido</Text>
                <Boton text="Ir a contador" preciona={() => navigation.navigate('Contador')}></Boton>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        backgroundColor: '#ACC'
    },
    header: {
        flex: 0.2,
        backgroundColor: '#CCC',
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerText: {
        fontSize: 24,
        fontWeight: 'bold'
    },
    content: {
        flex: 0.5,
        backgroundColor: '#FFF',
        marginVertical: 20,
        paddingHorizontal: 20,
    },
    contentText: {
        fontSize: 18,
    }
});

export default ExampleFlexbox;