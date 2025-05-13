import { ScrollView, View } from 'react-native'

import { ChildCard } from '../../../components/ChildCard/ChildCard'
import { AddButton } from '../../../components/Button/AddButton/AddButton'
import { ImgBackground } from '../../../components/ImgBackground/ImgBackground'

import api from '../../../api'
import useIntl from '../../../hooks/useIntl'
import { useQuery } from '../../../hooks/useQuery'

import Loading from '../../../components/Loading/Loading'

import { styles } from './styles'
import { RP } from '../../../utils/constants/routes.constants'

export const ListPlayers = () => {
    const { formatMessage } = useIntl()

    const { data, loading, error } = useQuery({
        functionFetch: api.player.playersByUser,
    })

    if (!data) return null

    const renderList = () => (
        <ImgBackground title={formatMessage({ id: 'text.players' })}>
            <View style={styles.container}>
                <AddButton buttonName='add' route={RP.signUpPlayer} />
                {loading ? (
                    <Loading loading={loading} />
                ) : (
                    <ScrollView style={styles.list}>
                        {data.payload?.map(item => (
                            <ChildCard key={item._id} {...item} />
                        ))}
                    </ScrollView>
                )}
            </View>
        </ImgBackground>
    )

    return renderList()
}
