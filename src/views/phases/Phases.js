import { View } from 'react-native'

import Loading from '../../components/Loading/Loading'
import { ImgBackground } from '../../components/ImgBackground/ImgBackground'
import avatar from '../../assets/ActImg/cocodrilo.png'

import api from '../../api'
import useIntl from '../../hooks/useIntl'
import { useQuery } from '../../hooks/useQuery'

import { styles } from './styles'
import { PhaseCard } from '../../components/PhaseCard/PhaseCard'

const Phases = ({ navigation }) => {
  const { formatMessage } = useIntl()
  const { data, loading } = useQuery({
    functionFetch: api.phases.getPhases,
  })

  const payload = data.payload ?? []
  //console.log(payload)

  const rows = [[payload[0], payload[4]], [payload[1]], [payload[2], payload[3]]]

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
              {row.map((item, index) => (
                <PhaseCard data={item} navigation={navigation} key={index} />
              ))}
            </View>
          )
      )}
    </View>
  )
  return (
    <ImgBackground title={formatMessage({ id: 'title.phases' })} avatar={avatar}>
      {renderPhases}
    </ImgBackground>
  )
}

export default Phases
