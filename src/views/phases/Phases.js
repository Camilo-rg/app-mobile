import React from 'react'
import { View, StyleSheet, Image, Text, TouchableOpacity } from 'react-native'

import { RP } from '../../utils/constants/routes.constants'
import { ImgBackground } from '../../components/ImgBackground/ImgBackground'
import { styles } from './styles'

const Phases = ({ navigation }) => {
    return (
        <ImgBackground title='Fases'>
            <View style={styles.body}>
                <View style={styles.bodyContainer}>
                    <TouchableOpacity
                        onPress={() => navigation.navigate(RP.findThePair)}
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
                        onPress={() => navigation.navigate('Actividad1C')}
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
        </ImgBackground>
    )
}

export default Phases
