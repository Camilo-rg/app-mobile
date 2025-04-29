import { ScrollView, View } from 'react-native'

import { ChildCard } from '../../../components/ChildCard/ChildCard'
import { ImgBackground } from '../../../components/ImgBackground/ImgBackground'
import { AddButton } from '../../../components/Button/AddButton/AddButton'
import useIntl from '../../../hooks/useIntl'

export const ListPlayers = ({ navigation }) => {
    const { formatMessage } = useIntl()
    return (
        <ImgBackground title='Jugadores'>
            <View style={{ flex: 1 }}>
                <AddButton
                    buttonName={formatMessage({
                        id: 'button.add',
                        objVars: { field: formatMessage({ id: 'button.player' }) },
                    })}
                />
                <ScrollView
                    style={{
                        flex: 0.95,
                        width: '85%',
                        marginBottom: 50,
                        borderRadius: 20,
                        alignSelf: 'center',
                    }}
                >
                    <ChildCard name='Celeste Perez ' gender='Female' />
                    <ChildCard name='Celeste Perez ' gender='Female' />
                    <ChildCard name='Celeste Perez ' gender='Female' />
                    <ChildCard name='Celeste Perez ' gender='Female' />
                </ScrollView>
            </View>
        </ImgBackground>
    )
}
