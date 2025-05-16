import React, { useEffect, useRef, useState } from "react";
import { ImageBackground, Text, View } from "react-native";
import * as Animatable from "react-native-animatable";
import { DragDropContextProvider, Draggable, Droppable } from "./dragAndDrope";
import { animacion_categorias, animaciones, imagenes } from "./assets";
import styles from "./styles";
import LottieView from "lottie-react-native";

// Elementos y sus categorias
const objetosListaInicial = {
  numeros: [
    { nombre: "numero1", imagen: imagenes.numero1 },
    { nombre: "numero2", imagen: imagenes.numero2 },
    { nombre: "numero3", imagen: imagenes.numero3 },
    { nombre: "numero4", imagen: imagenes.numero4 },
  ],
  caras: [
    { nombre: "cara1", imagen: imagenes.cara1 },
    { nombre: "cara2", imagen: imagenes.cara2 },
    { nombre: "cara3", imagen: imagenes.cara3 },
    { nombre: "cara4", imagen: imagenes.cara4 },
  ],
  vehiculos: [
    { nombre: "vehiculo1", imagen: imagenes.vehiculo1 },
    { nombre: "vehiculo2", imagen: imagenes.vehiculo2 },
    { nombre: "vehiculo3", imagen: imagenes.vehiculo3 },
    { nombre: "vehiculo4", imagen: imagenes.vehiculo4 },
  ],
  lugares: [
    { nombre: "lugar1", imagen: imagenes.lugar1 },
    { nombre: "lugar2", imagen: imagenes.lugar2 },
    { nombre: "lugar3", imagen: imagenes.lugar3 },
    { nombre: "lugar4", imagen: imagenes.lugar4 },
  ],
  sentidos: [
    { nombre: "sentido1", imagen: imagenes.sentido1 },
    { nombre: "sentido2", imagen: imagenes.sentido2 },
    { nombre: "sentido3", imagen: imagenes.sentido3 },
    { nombre: "sentido4", imagen: imagenes.sentido4 },
  ],
};

const MENSAJE_INICIAL = "Arrastra las imágenes sueltas a la categoría a la que corresponden";
const MENSAJE_INICIAL_2 = "Arrastra las imágenes del recuadro grande al recuadro pequeño";
const MENSAJE_COMPLETADO = "¡Bien hecho!";

const Juego = (props) => {
  const [nivel, setNivel] = useState(0);
  const [objetosLista, setObjetosLista] = useState([]);
  const [animacion, setAnimacion] = useState("");
  const filas = useRef(0);
  const columnas = useRef(0);

  useEffect(() => {
    iniciarJuego();
    props.mostrarMensaje(MENSAJE_INICIAL, 4000);
    setTimeout(() => {
      props.mostrarMensaje(MENSAJE_INICIAL_2, 3500);
    }, 4100);
  }, []);

  useEffect(() => {
    if (nivel > 2) {
      props.setNivelSuperado();
    } else {
      iniciarJuego();
    }
  }, [nivel]); 

  const iniciarJuego = () => {
    if (nivel === 0) {
      filas.current = 2;
      columnas.current = 2;
    } else if (nivel === 1) {
      filas.current = 3;
      columnas.current = 3;
    } else if (nivel === 2) {
      filas.current = 4;
      columnas.current = 4;
    }

    const objetos = obtenerObjetos(objetosListaInicial);
    const objetosAleatorizados = aleatorizarObjetos(objetos);
    const objetosConPosiciones = llenarCordenadas(objetosAleatorizados);
    setObjetosLista(objetosConPosiciones);
  };

  const llenarCordenadas = (objetos) => {
    for (let i = 0; i < filas.current; i++) {
      for (let j = 0; j < columnas.current; j++) {
        const indice = i * columnas.current + j;
        objetos[indice].cordX = j * (100 / columnas.current) + (100/filas.current-20)/2; 
        objetos[indice].cordY = i * (100 / filas.current) + (100/columnas.current-20)/2;
      }
    }
    return objetos;
  };

  const aleatorizarObjetos = (objetos) => {
    const objetosCopia = [...objetos];
    for (let i = 0; i < objetos.length; i++) {
      const indice = Math.floor(Math.random() * objetos.length);
      const objeto = objetosCopia[indice];
      objetosCopia[indice] = objetosCopia[i];
      objetosCopia[i] = objeto;
    }
    return objetosCopia;
  };

  // Funcion que dada un numero n de objetos los obtiene aleatoriamente de cada categoria de forma equitativa
  const obtenerObjetos = (objetosPorCategoria) => {
    const total = filas.current * columnas.current;
    const categorias = Object.keys(objetosPorCategoria);
    const cantidadCategorias = categorias.length;
    const resultado = [];

    // Mezclar aleatoriamente los objetos de cada categoría
    const objetosMezclados = categorias.map((cat) => {
      const copia = [...objetosPorCategoria[cat]];
      for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
      }
      return copia;
    });

    let conteoPorCategoria = Array(cantidadCategorias).fill(0);
    let indiceCategoria = 0;

    for (let i = 0; i < total; i++) {
      let intentos = 0;
      while (
        conteoPorCategoria[indiceCategoria] >=
        objetosMezclados[indiceCategoria].length
      ) {
        indiceCategoria = (indiceCategoria + 1) % cantidadCategorias;
        if (++intentos > cantidadCategorias) return resultado; 
      }

      resultado.push({
        ...objetosMezclados[indiceCategoria][
          conteoPorCategoria[indiceCategoria]
        ],
        categoria: categorias[indiceCategoria],
      });
      conteoPorCategoria[indiceCategoria]++;
      indiceCategoria = (indiceCategoria + 1) % cantidadCategorias;
    }

    return resultado;
  };

  const handleDropFail = (item, droppableId) => {
    props.aumentarErrores();
  };

  const handleDrop = (item, droppableId) => {
    props.aumentarPuntaje();
    setAnimacion(droppableId);

    const newItems = objetosLista.filter((i) => i.nombre !== item.nombre);

    if (newItems.length === 0) {
      props.mostrarMensaje(MENSAJE_COMPLETADO, 2000);
      if (nivel === 0) props.aumentarEstampillasAmarillas();
      else if (nivel === 1) props.aumentarEstampillasAzules();
      else if (nivel === 2) props.aumentarEstampillasMoradas();
      setTimeout(() => {
        setNivel(nivel + 1);
      }, 1500);
    }

    setObjetosLista(newItems);
  };

  return (
    <DragDropContextProvider style={{ height: "100%", width: "100%" }}>
      <ImageBackground
        style={styles.juego}
        resizeMode="cover"
      >
        {/* Categorías */}
        <View
          style={{
            flex: 0.45,
            justifyContent: "space-around",
            alignItems: "center",
            borderStyle: "dashed",
          }}
        >
          <Text style={styles.txtCategoria}>Categorias</Text>
          <View style={styles.categoriasContainer}>
            {/*Categoría Numeros */}
            <Droppable
              key="numeros"
              id="numeros"
              droppableId="numeros"
              style={{ ...styles.categoria, left: "5%", top: "5%" }}
            >
              <Animatable.Image
                {...(animacion === "numeros" ? animaciones.resaltar : {})}
                source={imagenes.numero1}
                style={{ width: "100%", height: "100%", resizeMode: "contain" }}
              />
              {animacion === "numeros" &&

                <LottieView
                  source={animacion_categorias}
                  autoPlay
                  loop={false}
                  style={{
                    width: "200%",
                    height: "200%",
                    position: "absolute",
                    left: "-50%",
                    top: "-50%",
                    zIndex: -1
                  }}
                  onAnimationFinish={() => {
                    setAnimacion("");
                  }}
                />
              }
            </Droppable>
            {/*Categoría Vehiculos */}
            <Droppable
              key="vehiculos"
              id="vehiculos"
              droppableId="vehiculos"
              style={{ ...styles.categoria, right: "5%", top: "5%" }}
            >
              <Animatable.Image
                {...(animacion === "vehiculos" ? animaciones.resaltar : {})}
                source={imagenes.vehiculo1}
                style={{ width: "100%", height: "100%", resizeMode: "contain" }}
              />
              {animacion === "vehiculos" &&

                <LottieView
                  source={animacion_categorias}
                  autoPlay
                  loop={false}
                  style={{
                    width: "200%",
                    height: "200%",
                    position: "absolute",
                    left: "-50%",
                    top: "-50%",
                    zIndex: -1
                  }}
                  onAnimationFinish={() => {
                    setAnimacion("");
                  }}
                />
              }
            </Droppable>
            {/*Categoría Caras */}
            <Droppable
              key="caras"
              id="caras"
              droppableId="caras"
              style={{ ...styles.categoria, left: "35%", top: "35%" }}
            >
              <Animatable.Image
                {...(animacion === "caras" ? animaciones.resaltar : {})}
                source={imagenes.cara1}
                style={{ width: "100%", height: "100%", resizeMode: "contain" }}
              />
              {animacion === "caras" &&

                <LottieView
                  source={animacion_categorias}
                  autoPlay
                  loop={false}
                  style={{
                    width: "200%",
                    height: "200%",
                    position: "absolute",
                    left: "-50%",
                    top: "-50%",
                    zIndex: -1
                  }}
                  onAnimationFinish={() => {
                    setAnimacion("");
                  }}
                />
              }
            </Droppable>
            {/*Categoría Lugares */}
            <Droppable
              key="lugares"
              id="lugares"
              droppableId="lugares"
              style={{ ...styles.categoria, left: "5%", bottom: "5%" }}
            >
              <Animatable.Image
                {...(animacion === "lugares" ? animaciones.resaltar : {})}
                source={imagenes.lugar1}
                style={{ width: "100%", height: "100%", resizeMode: "contain" }}
              />
              {animacion === "lugares" &&

                <LottieView
                  source={animacion_categorias}
                  autoPlay
                  loop={false}
                  style={{
                    width: "200%",
                    height: "200%",
                    position: "absolute",
                    left: "-50%",
                    top: "-50%",
                    zIndex: -1
                  }}
                  onAnimationFinish={() => {
                    setAnimacion("");
                  }}
                />
              }
            </Droppable>
            {/*Categoría Sentidos */}
            <Droppable
              key="sentidos"
              id="sentidos"
              droppableId="sentidos"
              style={{ ...styles.categoria, right: "5%", bottom: "5%" }}
            >
              <Animatable.Image
                {...(animacion === "sentidos" ? animaciones.resaltar : {})}
                source={imagenes.sentido1}
                style={{ width: "100%", height: "100%", resizeMode: "contain" }}
              />
              {animacion === "sentidos" &&

                <LottieView
                  source={animacion_categorias}
                  autoPlay
                  loop={false}
                  style={{
                    width: "200%",
                    height: "200%",
                    position: "absolute",
                    left: "-50%",
                    top: "-50%",
                    zIndex: -1
                  }}
                  onAnimationFinish={() => {
                    setAnimacion("");
                  }}
                />
              }
            </Droppable>
          </View>
        </View>

        {/* Lista de objetos (arrastrables) */}
        <View style={styles.objetosContainer}>
          {objetosLista.map(
            (item) => (
              // item.disponible ? (
              <Draggable
                key={item.nombre}
                item={{ nombre: item.nombre }}
                targetId={item.categoria}
                onDrop={handleDrop}
                onDropFail={handleDropFail}
                style={{ 
                  resizeMode: "contain",
                  position: "absolute",
                  left: `${item.cordX}%`,
                  top: `${item.cordY}%`,
                  width: `20%`,
                  height: `20%`,
                  zIndex: 1,
                  backgroundColor: "blue ",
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
            )
          )}
        </View>
      </ImageBackground>
    </DragDropContextProvider>
  );
};

export default Juego;
