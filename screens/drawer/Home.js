import React from "react";
import { StyleSheet, View, Text, ScrollView } from "react-native";
import Boton from "../../component/boton";

const HomeD = ({ navigation }) => {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerText}>Homeless</Text>
            </View>
            <View style={styles.content}>
                <Text style={styles.contentText}>MENU</Text>
                <Boton text="Ir a Screen 1" preciona={() => navigation.navigate('ScreenOne')}></Boton>
                <Boton text="Ir a Screen 2" preciona={() => navigation.navigate('ScreenTwo')}></Boton>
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
        fontSize: 20,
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

export default HomeD;