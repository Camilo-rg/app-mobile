import React from 'react';
import { View, Image, Text, TouchableOpacity } from 'react-native';

import { RP } from '../../utils/constants/routes.constants';
import { ImgBackground } from '../../components/ImgBackground/ImgBackground';
import { styles } from './styles';
import { useQuery } from '../../hooks/useQuery';
import api from '../../api';
import Loading from '../../components/Loading/Loading';

const Phases = ({ navigation }) => {
    const { data, loading} = useQuery({
        functionFetch: api.phases.getPhases,
    });

     

    // Verifica si data.payload es un array válido
    const payload = Array.isArray(data?.payload) ? data.payload : [];

    console.log(payload.map((item) => item));
    // Divide las tarjetas en filas según el diseño deseado
    const rows = [
        payload.slice(0, 2), // Primer fila (2 tarjetas)
        payload.slice(2, 3), // Segunda fila (1 tarjeta)
        payload.slice(3, 5), // Tercera fila (2 tarjetas)
    ];

    return (
        <ImgBackground title="Fases">
            {loading ? (
                <Loading loading={loading} />
            ) : (
                <View style={styles.body}>
                    {rows.map((row, rowIndex) => (
                        row.length > 0 && ( // Asegúrate de que la fila no esté vacía
                            <View
                                key={rowIndex}
                                style={row.length === 1 ? styles.singleCardRow : styles.row}
                            >
                                {row.map((item) => (
                                    <View style={styles.bodyContainer} key={item._id}>
                                        <TouchableOpacity
                                            onPress={() => navigation.navigate(RP.actividad3A)}
                                        >
                                            <View style={styles.menuBox}>
                                                <Image
                                                    style={styles.icon}
                                                    source={{ uri: item.icon }}
                                                />
                                                <Text style={styles.info}>{item.namePhase}</Text>
                                            </View>
                                        </TouchableOpacity>
                                    </View>
                                ))}
                            </View>
                        )
                    ))}
                </View>
            )}
        </ImgBackground>
    );
};

export default Phases;