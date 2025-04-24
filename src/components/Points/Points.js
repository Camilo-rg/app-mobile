import { BlurView } from 'expo-blur'
import {  Text, View } from 'react-native'
import * as Animatable from 'react-native-animatable'

import { styles } from './Styles'
export const Points = () => {
    const animaciones = {
        animation: 'rotate',
        duration: 3000,
        easing: 'linear',
        iterationCount: 'infinite',
    }
    return (
        <BlurView intensity={200} style={styles.blurPuntaje}>
            <View>
                <Text style={styles.txtpuntaje}>PUNTAJE</Text>
            </View>
            <View style={styles.viewScore}>
                <Text style={{ fontSize: 40 }}>0</Text>
            </View>
            <View style={{ flexDirection: 'row' }}>
                <View>
                    <Animatable.Image
                        {...animaciones}
                        style={styles.estampillas}
                        source={require('../../assets/estampillas/estampillaAmarilla.png')}
                    />
                </View>
                <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
                    <Text style={styles.txtPuntajeInterno}> x </Text>
                    <Text style={styles.txtPuntajeInterno}>0</Text>
                </View>
            </View>
            <View style={{ flexDirection: 'row' }}>
                <View>
                    <Animatable.Image
                        {...animaciones}
                        style={styles.estampillas}
                        source={require('../../assets/estampillas/estampillaAzul.png')}
                    />
                </View>
                <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
                    <Text style={styles.txtPuntajeInterno}> x </Text>
                    <Text style={styles.txtPuntajeInterno}>0</Text>
                </View>
            </View>
            <View style={{ flexDirection: 'row' }}>
                <View>
                    <Animatable.Image
                        {...animaciones}
                        style={styles.estampillas}
                        source={require('../../assets/estampillas/estampillaMorada.png')}
                    />
                </View>
                <View style={{ alignSelf: 'flex-end', flexDirection: 'row' }}>
                    <Text style={styles.txtPuntajeInterno}> x </Text>
                    <Text style={styles.txtPuntajeInterno}>0</Text>
                </View>
            </View>
        </BlurView>
    )
}

export default Points

