import React, { useState, useRef, useEffect } from "react";
import { View, StyleSheet, Image, PanResponder, Text, TouchableOpacity, ImageBackground } from "react-native";
import Svg, { Line } from 'react-native-svg';
import * as ScreenOrientation from 'expo-screen-orientation'

const Act1b = ({navigation}) => {

    useEffect(() => {
        // Bloquear la orientación a horizontal al entrar en la pantalla
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);

        // Desbloquear la orientación al salir de la pantalla
        return () => {
            ScreenOrientation.unlockAsync();
        };
    }, []);


    const [objects1, setObjects1] = useState([
        {
            id: 1,
            category: "objeto",
            image: require('../../assets/Actimg/Act1-Naranja.jpg'),
        },
        {
            id: 2,
            category: "objeto",
            image: require('../../assets/Actimg/Act1-Silla.jpg'),
        },
        {
            id: 3,
            category: "objeto",
            image: require('../../assets/Actimg/Act1-Zapato.jpg'),
        },
    ]);

    const [objects2, setObjects2] = useState([
        {
            id: 4,
            category: "objeto",
            image: require('../../assets/Actimg/Act1-Silla.jpg'),
        },
        {
            id: 5,
            category: "objeto",
            image: require('../../assets/Actimg/Act1-Zapato.jpg'),
        },
        {
            id: 6,
            category: "objeto",
            image: require('../../assets/Actimg/Act1-Naranja.jpg'),
        },
    ]);

    const renderObjects = (objects) => {
        return objects.map((object) => (
            <View key={object.id} style={styles.object}>
                <Image source={object.image} style={styles.image} />
            </View>
        ));
    };


    return (
        
        //<View style={styles.container}>
            <ImageBackground source={require('../../assets/bgnubes.jpg')} style={styles.backgroundImage} resizeMode="stretch">
            <Text style={styles.instructions1}>Actividad 1: Parejitas</Text>
            <ImageBackground source={require('../../assets/bgnubes.jpg')} style={styles.backgroundImage2}>
            {renderObjects(objects1)}
            </ImageBackground>
            <Text style={styles.instructions2}>Une los objetos que son iguales</Text>
            <ImageBackground source={require('../../assets/bgnubes.jpg')} style={styles.backgroundImage3}>
            {renderObjects(objects2)}
            </ImageBackground>            
            <View style={{marginTop: 220}}>
            <TouchableOpacity style={styles.cajaBoton} onPress={() => { navigation.navigate('Actividad2') }} >
                <Text style={styles.TextoBoton}>--►</Text>
            </TouchableOpacity>
            </View>
            </ImageBackground>
        //</View>


    );
};

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#ffebcd',
        padding: 30,
        flexDirection: 'row',
    },
    backgroundImage: {
        flex: 1,
        flexDirection: 'row',
        padding: 30
      },
      backgroundImage2: {
        flex: 0.5,
        alignItems: 'flex-start'
      },
      backgroundImage3: {
        flex: 0.5,        
        alignItems: 'flex-end',
        resizeMode: 'contain'
      },
    instructions1: {
        position: 'absolute',
        top: '20%',
        left: '10%',
        transform: [{ translateX: -50 }, { translateY: -50 }],
        fontSize: 25,
        fontWeight: 'bold',
        textAlign: 'center',
        zIndex: 2,
        fontFamily: 'monospace',
        color: '#525FE1',
    },
    instructions2: {
        position: 'absolute',
        top: '31%',
        left: '50%',
        transform: [{ translateX: -50 }, { translateY: -50 }],
        fontSize: 18,
        textAlign: 'center',
        zIndex: 2,
    },
    image: {
        width: 80,
        height: 80,
        borderRadius: 10,
        resizeMode: 'contain',
        borderColor: 'black',
        borderWidth: 3,
    },
    cajaBoton: {
        backgroundColor: '#525FE1',
        borderRadius: 30,
        paddingVertical: 1,
        width: 50,
    },
    TextoBoton: {
        textAlign: 'center',
        color: 'white',
        fontWeight: 'bold',
        fontSize: 20,
    },
});


export default Act1b;

/*container: {
        flex: 1,
        backgroundColor: "#ffffff",
    },
    text: {
        fontSize: 20,
        fontWeight: "bold",
    },
    row: {
        flex: 1,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: "space-around",
        alignItems: 'center',
    },
    object: {
        width: 80,
    },
    image: {
        width: 100,
        height: 100,
        borderRadius: 80,
        borderColor: "black",
    },*/

/*<View style={styles.container}>
            <View style={styles.row}>
                {renderObjects(objects1)}
            </View>
            <View style={styles.row}>
                {renderObjects(objects2)}
            </View>
    </View>*/

/*const [objects1, setObjects1] = useState([
        {
            id: 1,
            category: "objeto",
            image: require('../../assets/Actimg/Act1-Naranja.jpg'),
        },
        {
            id: 2,
            category: "objeto",
            image: require('../../assets/Actimg/Act1-Silla.jpg'),
        },
        {
            id: 3,
            category: "objeto",
            image: require('../../assets/Actimg/Act1-Zapato.png'),
        },
    ]);

    const [objects2, setObjects2] = useState([
        {
            id: 4,
            category: "objeto",
            image: require('../../assets/Actimg/Act1-Naranja.jpg'),
        },
        {
            id: 5,
            category: "objeto",
            image: require('../../assets/Actimg/Act1-Silla.jpg'),
        },
        {
            id: 6,
            category: "objeto",
            image: require('../../assets/Actimg/Act1-Zapato.png'),
        },
    ]);

    const handleTouchStart = (id) => {
        // Inicializa la línea entre el objeto actual y el siguiente objeto de la misma categoría.
        let line = {
            id: id,
            start: { x: 0, y: 0 },
            end: { x: 0, y: 0 },
        };
        setObjects1((objects) => {
            objects.forEach((object) => {
                if (object.id === id) {
                    object.line = line;
                }
            });
            return objects;
        });
    };

    const handleTouchMove = (event) => {
        // Actualiza la posición de la línea.
        let line = objects1.find((object) => object.id === event.nativeEvent.id);
        line.end.x = event.nativeEvent.locationX;
        line.end.y = event.nativeEvent.locationY;
        setObjects1((objects) => {
            objects.forEach((object) => {
                if (object.id === event.nativeEvent.id) {
                    object.line = line;
                }
            });
            return objects;
        });
    };

    const handleTouchEnd = () => {
        // Verifica si la línea conecta dos objetos de la misma categoría.
        let connected = false;
        objects1.forEach((object1) => {
            if (object1.line) {
                objects2.forEach((object2) => {
                    if (object1.line.id === object2.id && object1.category === object2.category) {
                        connected = true;
                    }
                });
            }
        });
    }


    const renderObjects = (objects) => {
        return objects.map((object) => (
            <View key={object.id} style={styles.object}>
                <Image source={object.image} style={styles.image} onTouchStart={() => handleTouchStart(object.id)}

                />
            </View>
        ));
    };*/