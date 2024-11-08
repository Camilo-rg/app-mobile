import React, { useRef, useState, useEffect } from 'react'
import {
    View,
    StyleSheet,
    StatusBar,
    PanResponder,
    Animated,
    Image,
    Text,
    ImageBackground,
    TouchableOpacity,
} from 'react-native'
import { useFonts } from 'expo-font'
import * as ScreenOrientation from 'expo-screen-orientation'
import { useIsFocused } from '@react-navigation/native'
import { RFPercentage, RFValue } from 'react-native-responsive-fontsize'
import * as Animatable from 'react-native-animatable'

const Fases = ({ navigation }) => {
    const isFocused = useIsFocused()

    useEffect(() => {
        /* const lockOrientation = async () => {
            await ScreenOrientation.lockAsync(
                ScreenOrientation.OrientationLock.PORTRAIT
            )
        } */
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP)

        /* if (isFocused) {
            lockOrientation()
        } */

        navigation.setOptions({
            headerShown: false,
        })
        return () => {
            ScreenOrientation.unlockAsync()
        }

        // Opcional: Limpiar la orientación cuando el componente se desmonte
        /* return () => {
            const unlockOrientation = async () => {
                await ScreenOrientation.unlockAsync()
            }

            unlockOrientation()
        } */
    }, [])

    const [fontsLoaded] = useFonts({
        Akaju: require('../../../assets/fonts/Akaju.otf'),
        Ocean: require('../../../assets/fonts/SuperOcean.ttf'),
    })

    if (!fontsLoaded) {
        return null
    }

    return (
        <ImageBackground
            source={require('../../../assets/Actfondos/fases2.png')}
            style={styles.container}
        >
            <StatusBar hidden={true} />
            <View style={styles.header}>
                <View style={styles.headerContent}>
                    <Image
                        style={styles.avatar}
                        source={require('../../../assets/Actimg/cocodrilo.png')}
                    />

                    <Text style={styles.name}>FASES</Text>
                </View>
            </View>

            <View style={styles.body}>
                <View style={styles.viewPosi}>
                    <TouchableOpacity
                    /* onPress={() => navigation.navigate('Actividad1A')} */
                    >
                        <View style={styles.menuBox}>
                            <Image
                                style={styles.icon}
                                source={require('../../../assets/fases/asociacion.png')}
                            />
                            <Text style={styles.info}>Asociación</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => navigation.navigate('Actividad1S')}
                    >
                        <View style={styles.menuBox}>
                            <Image
                                style={styles.icon}
                                source={require('../../../assets/fases/seleccion.png')}
                            />
                            <Text style={styles.info}>Selección</Text>
                        </View>
                    </TouchableOpacity>
                </View>
                <View style={styles.viewPosi}>
                    <TouchableOpacity
                        onPress={() => navigation.navigate('Actividad3C')}
                    >
                        <View style={styles.menuBox}>
                            <Image
                                style={styles.icon}
                                source={require('../../../assets/fases/clasificacion.png')}
                            />
                            <Text style={styles.info}>Clasificación</Text>
                        </View>
                    </TouchableOpacity>
                </View>
                <View style={styles.viewPosi}>
                    <TouchableOpacity
                        onPress={() => navigation.navigate('Actividad1D')}
                    >
                        <View style={styles.menuBox}>
                            <Image
                                style={styles.icon}
                                source={require('../../../assets/fases/denominacion.png')}
                            />
                            <Text style={styles.info}>Denominacion</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <View style={styles.menuBox}>
                            <Image
                                style={styles.icon}
                                source={require('../../../assets/fases/generalizacion.png')}
                            />
                            <Text style={styles.info}>Generalización</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </View>
        </ImageBackground>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'space-between',
        //alignItems: 'center',
    },
    header: {
        //backgroundColor: '#00BFFF',
        backgroundColor: 'rgba(0, 191, 255, 0.8)',
    },
    headerContent: {
        padding: 30,
        alignItems: 'center',
    },
    avatar: {
        width: 130,
        height: 130,
        borderRadius: 63,
        borderWidth: 4,
        borderColor: 'white',
        marginBottom: 5,
    },
    name: {
        fontSize: 40,
        color: '#FFFFFF',
        //fontWeight: '800',
        fontFamily: 'Ocean',
        //color: '#06AED5',
    },
    body: {
        flex: 0.95,
        alignItems: 'center',
        alignSelf: 'center',
        //padding: 20,
        //borderWidth: 1,
        width: '85%',
        marginBottom: 50,
        backgroundColor: 'rgba(255, 232, 255,  0.5)',
        borderRadius: 20,
    },
    viewPosi: {
        flex: 1,
        flexDirection: 'row',
    },
    menuBox: {
        backgroundColor: 'rgba(0, 191, 255, 0.7)',
        borderRadius: 20,
        width: 120,
        height: 130,
        alignItems: 'center',
        justifyContent: 'center',
        margin: 10,
        shadowColor: 'black',
        /* shadowOpacity: 0.5,
        shadowOffset: {
            height: 2,
            width: -2,
        },
        elevation: 10, */
        shadowOffset: {
            width: 5,
            height: 5,
        },
        shadowRadius: 10,
        shadowOpacity: 0.5,
        elevation: 10,
    },
    icon: {
        width: 100,
        height: 100,
        resizeMode: 'contain',
        //backgroundColor: 'rgba(0, 191, 255, 0.5)',
    },
    info: {
        fontSize: 17,
        color: 'black',
        textAlign: 'center',
    },
})

export default Fases
