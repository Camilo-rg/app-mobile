import { View } from 'react-native'

import { Loading } from '../../components/Loading/Loading'
import avatar from '../../assets/ActImg/cocodrilo.png'
import { ImgBackground } from '../../components/ImgBackground/ImgBackground'

import api from '../../api'
import useIntl from '../../hooks/useIntl'
import { useQuery } from '../../hooks/useQuery'
import { usePlayers } from '../../hooks/usePlayers'

import { styles } from './styles'
import { PhaseCard } from '../../components/PhaseCard/PhaseCard'

const cardColors = [
  'rgba(171, 71, 188, 0.9)',
  'rgba(76, 175, 80, 0.9)',
  'rgba(255, 152, 0, 0.9)',
  'rgba(255, 87, 34, 0.9)',
  'rgba(33, 150, 243, 0.9)',
]

const Phases = ({ navigation }) => {
  const { activePlayer } = usePlayers()

  const { formatMessage } = useIntl()
  const { data, loading } = useQuery({
    functionFetch: api.phases.getPhases,
  })

  const payload = data.payload ?? []

  const phases = {
    association: null,
    classification: null,
    denomination: null,
    selection: null,
    generalization: null,
  }
  payload.forEach(item => (phases[item.namePhase] = item))

  const rows = [
    [phases.association, phases.selection],
    [phases.classification],
    [phases.denomination, phases.generalization],
  ]

  const renderPhases = loading ? (
    <Loading loading={loading} />
  ) : (
    <View style={styles.body}>
      {rows.map(
        (row, rowIndex) =>
          row.length > 0 && (
            <View
              key={rowIndex}
              style={row.length === 1 ? styles.singleCardRow : styles.row}
            >
              {row.map((item, index) => {
                const cardIndex = payload.findIndex(p => p?._id === item?._id)
                return (
                  <PhaseCard
                    data={item}
                    navigation={navigation}
                    key={index}
                    bgColor={cardColors[cardIndex]}
                  />
                )
              })}
            </View>
          ),
      )}
    </View>
  )

  return (
    <ImgBackground
      title={formatMessage({ id: 'title.phases' })}
      avatar={activePlayer?.avatar ?? avatar}
    >
      {renderPhases}
    </ImgBackground>
  )
}

export default Phases
