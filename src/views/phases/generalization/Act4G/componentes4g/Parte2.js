import React, { useEffect, useState } from "react";
import { Image, ImageBackground, View } from "react-native";
import * as Animatable from "react-native-animatable";
import { DragDropContextProvider, Draggable, Droppable } from "./dragAndDrope";
import { animaciones, imagenes } from "./assets";
import styles from "./styles";
import AnimedImage from "./AnimedImage";

// Patines disponibles
const patines = [
  { nombre: "patin1", imagen: imagenes.patin1, disponible: true },
  { nombre: "patin2", imagen: imagenes.patin2, disponible: true },
  { nombre: "patin3", imagen: imagenes.patin3, disponible: true },
  { nombre: "patin4", imagen: imagenes.patin4, disponible: true },
  { nombre: "patin5", imagen: imagenes.patin5, disponible: true },
  { nombre: "patin6", imagen: imagenes.patin6, disponible: true },
];

// Patines deseados por cada personaje
const paula = { nombre: patines[4].nombre, imagen: patines[4].imagen };
const jesus = { nombre: patines[1].nombre, imagen: patines[1].imagen };

const MENSAJE_INICIAL = "Ayuda a Paula y Jesús a escojer sus patines.";
const MENSAJE_INICIAL_2 = "Arrastra los patines del estante hacia ellos. ";
const MENSAJE_COMPLETADO = "¡Bien hecho!";

const Parte2 = (props) => {
  const [patinItems, setPatinItems] = useState(patines);
  const [paulaItem, setPaulaItem] = useState(paula);
  const [jesusItem, setJesusItem] = useState(jesus);
  const [triggerJesus, setTriggerJesus] = useState(false);
  const [triggerPaula, setTriggerPaula] = useState(false);

  useEffect(() => {
    props.mostrarMensaje(MENSAJE_INICIAL, 4000);
    setTimeout(() => {
      props.mostrarMensaje(MENSAJE_INICIAL_2, 3500);
    }, 4100);
  }, []);

  const handleDropFail = (item, droppableId) => {
    const [personaje] = droppableId;

    if (personaje === "paula") setTriggerPaula(true);
    if (personaje === "jesus") setTriggerJesus(true);

    props.aumentarErrores();
  };

  const handleDrop = (item, droppableId) => {
    const [personaje] = droppableId;
    props.aumentarPuntaje();

    // Marcar el item del patin como no disponible
    setPatinItems((prevItems) =>
      prevItems.map((patin) => {
        if (patin.nombre === item.nombre) {
          return { ...patin, disponible: false };
        }
        return patin;
      })
    );

    if (personaje === "paula") {
      setPaulaItem(null);
      if (jesusItem === null) {
        props.mostrarMensaje(MENSAJE_COMPLETADO, 2000);
        props.aumentarEstampillasAzules();
        setTimeout(() => {
          props.setNivelSuperado();
        }, 2000);
      }
    } else if (personaje === "jesus") {
      setJesusItem(null);
      if (paulaItem === null) {
        props.mostrarMensaje(MENSAJE_COMPLETADO, 2000);
        props.aumentarEstampillasAzules();
        setTimeout(() => {
          props.setNivelSuperado();
        }, 2000);
      }
    }
  };

  return (
    <DragDropContextProvider style={{ height: "100%", width: "100%" }}>
      <ImageBackground
        style={styles.juego2}
        source={imagenes.fondoPista}
        resizeMode="cover"
      >
        {/* Lista de patines (arrastrables) */}
        <View style={styles.patinesContainer}>
          {patinItems.map((item) =>
            item.disponible ? (
              <Draggable
                key={item.nombre}
                item={{ nombre: item.nombre }}
                targetId={item.nombre}
                onDrop={handleDrop}
                onDropFail={handleDropFail}
                style={{
                  resizeMode: "contain",
                  aspectRatio: 1,
                  width: "45%",
                  zIndex: 1,
                }}
              >
                <Animatable.Image
                  {...animaciones.pulso}
                  source={item.imagen}
                  style={{
                    width: "100%",
                    height: "100%",
                    resizeMode: "contain",
                  }}
                />
              </Draggable>
            ) : (
              <View
                key={item.nombre}
                style={{
                  position: "absolute",
                  resizeMode: "contain",
                  aspectRatio: 1,
                  width: "50%",
                  left: `${item.cordX}%`,
                  top: `${item.cordY}%`,
                  zIndex: 1,
                }}
              >
                <Animatable.Image
                  {...animaciones.pulso}
                  style={{
                    width: "100%",
                    height: "100%",
                    resizeMode: "contain",
                    opacity: 0,
                  }}
                />
              </View>
            )
          )}
        </View>

        {/* Personaje Paula */}
        <View>
          <Droppable
            id="paula-dialogo"
            droppableId={["paula", paulaItem?.nombre]}
            style={styles.dialogoDropZone}
          >
            <Image
              style={{ ...styles.dialogoImagen, opacity: paulaItem ? 1 : 0 }}
              source={imagenes.dialogo}
            />
            {paulaItem && (
              <Image source={paulaItem.imagen} style={styles.iconoPatin} />
            )}
          </Droppable>
          {paulaItem ? (
            <Droppable
              id="paula-personaje"
              droppableId={["paula", paulaItem?.nombre]}
              style={styles.personajeDropZone}
            >
              <AnimedImage
                initialImage={imagenes.paula}
                animationFrames={[
                  imagenes.paula_negando1,
                  imagenes.paula_negando2,
                ]}
                style={styles.personajeImagen}
                frameDuration={500}
                loop={2}
                trigger={triggerPaula}
                onFinish={() => setTriggerPaula(false)}
              />
            </Droppable>
          ) : (
            <View style={styles.personajeDropZone}>
              <Image
                source={imagenes.paula_patinando}
                style={{ ...styles.personajeImagen, aspectRatio: 0.5 }}
              />
            </View>
          )}
        </View>

        {/* Personaje Jesús */}
        <View>
          <Droppable
            id="jesus-dialogo"
            droppableId={["jesus", jesusItem?.nombre]}
            style={styles.dialogoDropZone}
          >
            <Image
              style={{ ...styles.dialogoImagen, opacity: jesusItem ? 1 : 0 }}
              source={imagenes.dialogo}
            />
            {jesusItem && (
              <Image source={jesusItem.imagen} style={styles.iconoPatin} />
            )}
          </Droppable>
          {jesusItem ? (
            <Droppable
              id="jesus-personaje"
              droppableId={["jesus", jesusItem?.nombre]}
              style={styles.personajeDropZone}
            >
              <AnimedImage
                initialImage={imagenes.jesus}
                animationFrames={[
                  imagenes.jesus_negando1,
                  imagenes.jesus_negando2,
                ]}
                style={styles.personajeImagen}
                frameDuration={500}
                loop={2}
                trigger={triggerJesus}
                onFinish={() => setTriggerJesus(false)}
              />
            </Droppable>
          ) : (
            <View style={styles.personajeDropZone}>
              <Image
                source={imagenes.jesus_patinando}
                style={{ ...styles.personajeImagen, aspectRatio: 0.6 }}
              />
            </View>
          )}
        </View>
      </ImageBackground>
    </DragDropContextProvider>
  );
};

export default Parte2;
