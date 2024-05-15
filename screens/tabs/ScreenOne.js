import React from "react";
import { StyleSheet, View, Text, ScrollView } from "react-native";
import Boton from "../../component/boton";

const ScreenOneT = ({ navigation }) => {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerText}>Screen One</Text>
            </View>
            <View style={styles.content}>
                <Text style={styles.contentText}>MENU</Text>
                <Boton text="Volver a Home" preciona={() => navigation.navigate('HomeT')}></Boton>
                <Boton text="Ir a Screen 2" preciona={() => navigation.navigate('ScreenTwoT')}></Boton>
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
        backgroundColor: '#CFC',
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

export default ScreenOneT;