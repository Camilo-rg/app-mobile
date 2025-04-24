import React, { useEffect } from 'react'
import { View, Image, Text, ImageBackground, TouchableOpacity } from 'react-native'

import Points from '../../../../components/Points/Points'
import Titles from '../../../../components/Titles/Titles'
import DragDropImg from '../../../../components/DragDropImg/DragDropImg'

import { dragImages, sampleImages } from './imgs'
import { useDragDrop } from '../../../../hooks/useDragDrop'
import { headerShows } from '../../../../utils/functions/headerShows'

import { styles } from './Styles'
import { RP } from '../../../../utils/constants/routes.constants'

export const FindThePair = ({ navigation }) => {
    useEffect(() => {
        headerShows(navigation)
    }, [])

    const { handleDrop, onDropZoneLayout, dropZonesRef, droppedItems } =
        useDragDrop()

    //region PANTALLA
    return (
        <ImageBackground
            source={require('../../../../assets/Actfondos/wallpaper7.png')}
            style={styles.container}
        >
            <Titles title='Actividad 1: ¡Encuentra el par!' />
            <View style={styles.innerContainer}>
                <View id='Contenedor actividad' style={styles.contenedorActividad}>
                    <View id='cont izquierdo externo' style={{ flex: 1 }}>
                        <View style={styles.viewInstru2}>
                            <Text>
                                Selecciona el objeto y desliza hasta que encuentresel
                                par correcto
                            </Text>
                            <Image
                                source={require('../../../../assets/bocina.png')}
                                style={styles.imageBocina}
                            />
                        </View>
                        <View
                            id='Contenedor izquierdo interno <-'
                            style={styles.contenedorIzq}
                        >
                            <View style={styles.filaDeImagenes}>
                                {dragImages.map((img, index) => {
                                    console.log('Imagen drag:', img)
                                    return (
                                        <DragDropImg
                                            key={index}
                                            onDrop={handleDrop}
                                            children={
                                                <Image
                                                    style={styles.image}
                                                    source={img.src}
                                                />
                                            }
                                        />
                                    )
                                })}
                            </View>
                        </View>
                    </View>

                    <View id='Contenedor derecho ->' style={styles.contenedorDer}>
                        {sampleImages.map(img => (
                            <View
                                key={img.id}
                                style={styles.dropZoneContainer}
                                ref={node => (dropZonesRef.current[img.id] = node)}
                                onLayout={event => onDropZoneLayout(event, img)}
                            >
                                <Image source={img.src} style={styles.image} />
                                <View style={styles.dropZone}>
                                    {droppedItems[img.id] && (
                                        <Image
                                            source={droppedItems[img.id].src}
                                            style={styles.image}
                                        />
                                    )}
                                </View>
                            </View>
                        ))}
                    </View>
                </View>
                <Points />
            </View>
            <View style={{ alignSelf: 'flex-end' }}>
                <TouchableOpacity
                    style={styles.cajaBoton}
                    onPress={() => {
                        navigation.navigate(RP.actividad2A)
                    }}
                >
                    <Text style={styles.TextoBoton}>--►</Text>
                </TouchableOpacity>
            </View>
        </ImageBackground>
    )
}

export default FindThePair
