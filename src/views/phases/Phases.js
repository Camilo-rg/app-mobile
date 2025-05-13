import React, { useEffect } from 'react'
import {
    View,
    StyleSheet,
    StatusBar,
    Image,
    Text,
    ImageBackground,
    TouchableOpacity,
} from 'react-native'
import * as NavigationBar from 'expo-navigation-bar';
import { useDispatch } from 'react-redux'
import { logout } from '../../services/Auth/auth.slice'
import { headerShows } from '../../utils/functions/headerShows'
import * as ScreenOrientation from 'expo-screen-orientation'
import { RP } from '../../utils/constants/routes.constants'
import { useQuery } from '../../hooks/useQuery';
import api from '../../api';



const Phases = ({ navigation }) => {
    const dispatch = useDispatch()
    const handleLogout = () => dispatch(logout())
    const {data} = useQuery ({functionFetch:api.phases.getPhases})
    console.log("Entrando a DATA QUERY: ")
    console.log(data)


    useEffect(() => {
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP)
        headerShows(navigation)
        NavigationBar.setVisibilityAsync('hidden');
        return () => {
            ScreenOrientation.unlockAsync()
        }
    }, [])

    return (
        <ImageBackground
            source={require('../../assets/Actfondos/fases2.png')}
            style={styles.container}
        >
            <StatusBar hidden={true} />
            <View style={styles.header}>
                <View style={styles.headerContent}>
                    <Image
                        style={styles.avatar}
                        source={require('../../assets/ActImg/cocodrilo.png')}
                    />
                    <TouchableOpacity onPress={handleLogout}>
                        <Text style={styles.name}>FASES</Text>
                    </TouchableOpacity>
                </View>
            </View>
            <View style={styles.body}>
                <View style={styles.bodyContainer}>
                    <TouchableOpacity
                        onPress={() => navigation.navigate(RP.actividad3A)}
                    >
                        <View style={styles.menuBox}>
                            <Image
                                style={styles.icon}
                                source={require('../../assets/fases/asociacion.png')}
                            />
                            <Text style={styles.info}>Asociación</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => navigation.navigate(RP.actividad1S)}
                    >
                        <View style={styles.menuBox}>
                            <Image
                                style={styles.icon}
                                source={require('../../assets/fases/seleccion.png')}
                            />
                            <Text style={styles.info}>Selección</Text>
                        </View>
                    </TouchableOpacity>
                </View>
                <View style={styles.bodyContainer}>
                    <TouchableOpacity
                        onPress={() => navigation.navigate(RP.actividad1C)}
                    >
                        <View style={styles.menuBox}>
                            <Image
                                style={styles.icon}
                                source={require('../../assets/fases/clasificacion.png')}
                            />
                            <Text style={styles.info}>Clasificación</Text>
                        </View>
                    </TouchableOpacity>
                </View>
                <View style={styles.bodyContainer}>
                    <TouchableOpacity
                        onPress={() => navigation.navigate(RP.actividad1D)}
                    >
                        <View style={styles.menuBox}>
                            <Image
                                style={styles.icon}
                                source={require('../../assets/fases/denominacion.png')}
                            />
                            <Text style={styles.info}>Denominación</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => navigation.navigate(RP.actividad1G)}
                    >
                        <View style={styles.menuBox}>
                            <Image
                                style={styles.icon}
                                source={require('../../assets/fases/generalizacion.png')}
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
    },
    header: {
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
        fontFamily: 'Ocean',
    },
    body: {
        flex: 0.95,
        alignItems: 'center',
        alignSelf: 'center',
        width: '85%',
        marginBottom: 50,
        backgroundColor: 'rgba(255, 232, 255,  0.5)',
        borderRadius: 20,
    },
    bodyContainer: {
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
    },
    info: {
        fontSize: 17,
        color: 'black',
        textAlign: 'center',
    },
})

export default Phases
