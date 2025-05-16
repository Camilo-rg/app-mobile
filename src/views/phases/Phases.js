import { View, Image, Text, TouchableOpacity } from 'react-native'

import Loading from '../../components/Loading/Loading'
import { ImgBackground } from '../../components/ImgBackground/ImgBackground'

import api from '../../api'
import useIntl from '../../hooks/useIntl'
import { useQuery } from '../../hooks/useQuery'
import { RP } from '../../utils/constants/routes.constants'

import { styles } from './styles'

const Phases = ({ navigation }) => {
    const { formatMessage } = useIntl()
    const { data, loading } = useQuery({
        functionFetch: api.phases.getPhases,
    })

    const payload = data.payload ?? []
    console.log(payload)

    const rows = [[payload[0], payload[1]], [payload[2]], [payload[3], payload[4]]]

    const renderPhases = loading ? (
        <Loading loading={loading} />
    ) : (
        <View style={styles.body}>
            {rows.map(
                (row, rowIndex) =>
                    row.length > 0 && (
                        <View
                            key={rowIndex}
                            style={
                                row.length === 1 ? styles.singleCardRow : styles.row
                            }
                        >
                            {row.map(item => (
                                <View style={styles.bodyContainer} key={item?._id}>
                                    <TouchableOpacity
                                        onPress={() =>
                                            navigation.navigate(
                                                RP[item?.namePhase].one
                                            )
                                        }
                                    >
                                        <View style={styles.menuBox}>
                                            <Image
                                                style={styles.icon}
                                                source={{ uri: item?.icon }}
                                            />
                                            <Text style={styles.info}>
                                                {formatMessage({
                                                    id: `text.${item?.namePhase}`,
                                                })}
                                            </Text>
                                        </View>
                                    </TouchableOpacity>
                                </View>
                            ))}
                        </View>
                    )
            )}
        </View>
    )
    return (
        <ImgBackground title={formatMessage({ id: 'title.phases' })}>
            {renderPhases}
        </ImgBackground>
    )
}

export default Phases
