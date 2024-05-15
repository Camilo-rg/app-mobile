return (
    <ImageBackground
        source={require("../../assets/bg1.png")}
        style={styles.container}>
        <View style={styles.container2}>
            <Text style={styles.txt1}>Actividad 2: Rellenando Chocolatinas</Text>
            <View style={styles.containerTxt}>
                <Text style={styles.txt2}>Organiza en el cuadro las imágenes que sean iguales
                    o similares a las que se presentan en la primera fila</Text>
            </View>
            <View style={styles.innerContainer}>
                <View style={styles.contenedorDer}>
                    <View style={{ flexDirection: 'row' }}>
                        <View style={styles.containerChoco}>
                            <Image source={require("../../assets/Actimg/Act2-Pollito.jpg")} style={styles.image}></Image>
                        </View>
                        <View style={styles.containerChoco}>
                            <Image source={require("../../assets/Actimg/Act2-Sandia.jpg")} style={styles.image}></Image>
                        </View>
                    </View>

                    <View style={{ flexDirection: 'row' }}>
                        <View style={styles.containerChoco}></View>
                        <View style={styles.containerChoco}></View>
                    </View>

                    <View style={{ flexDirection: 'row' }}>
                        <View style={styles.containerChoco}></View>
                        <View style={styles.containerChoco}></View>
                    </View>
                    <View style={{ flexDirection: 'row' }}>
                        <View style={styles.containerChoco}></View>
                        <View style={styles.containerChoco}></View>
                    </View>
                    <View style={{ flexDirection: 'row' }}>
                        <View style={styles.containerChoco}></View>
                        <View style={styles.containerChoco}></View>
                    </View>
                </View>
                <View id="Contenedor izquierdo" style={styles.contenedorIzq}>
                    <View style={styles.filaDeImagenes}>
                        {imageUrls.slice(0, 2).map((imageUrl, index) => (
                            <DragAndDropImage key={index} imageUrl={imageUrl} />
                        ))}
                    </View>
                    <View style={styles.filaDeImagenes}>
                        {imageUrls.slice(2, 4).map((imageUrl, index) => (
                            <DragAndDropImage key={index} imageUrl={imageUrl} />
                        ))}
                    </View>
                    <View style={styles.filaDeImagenes}>
                        {imageUrls.slice(4, 6).map((imageUrl, index) => (
                            <DragAndDropImage key={index} imageUrl={imageUrl} />
                        ))}
                    </View>
                    <View style={styles.filaDeImagenes}>
                        {imageUrls.slice(6, 8).map((imageUrl, index) => (
                            <DragAndDropImage key={index} imageUrl={imageUrl} />
                        ))}
                    </View>
                </View>
            </View>
        </View>
    </ImageBackground>

);