import React from "react";
import { ScrollView, View, Text, StyleSheet } from "react-native";

const Prueba = () => {
    return (
        
            <ScrollView style={styles.scrollview}>
                <View style={[styles.view, { flex: 0.2, backgroundColor:'green'}]}>
                    <Text style={styles.text}>Vista1</Text>
                </View>
                <View style={[styles.view, { flex: 0.8,backgroundColor:'blue' }]}>
                    <Text style={styles.text}>Vista2</Text>
                </View>
            </ScrollView>
    );
};

const styles = StyleSheet.create({
    
    scrollview:{
        flex: 1,
        backgroundColor: 'red',
    },
    view:{
        backgroundColor: '#ddd',
        padding: 10,
        height: 500,
    },
    text: {
        fontSize: 20,
    },
});

export default Prueba;