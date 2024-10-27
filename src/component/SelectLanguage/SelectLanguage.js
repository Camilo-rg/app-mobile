import { useState } from 'react'
import { View, Text } from 'react-native'
import { useTranslation } from 'react-i18next'
import { Picker } from '@react-native-picker/picker'

import useIntl from '../../hooks/useIntl'
import { LANGS } from '../../utils/constants/lang.constants'

import { styles } from './styles'

const { Item } = Picker

export const SelectLanguage = () => {
    const { i18n } = useTranslation()
    const { formatMessage } = useIntl()
    const [lang, setLang] = useState(i18n.language)

    const handleChangeLanguage = language => {
        setLang(language)
        i18n.changeLanguage(language)
    }

    return (
        <View style={styles.container}>
            <Text style={styles.label}>
                {formatMessage({ id: 'selectLanguage' })}
            </Text>

            <Picker
                onValueChange={handleChangeLanguage}
                style={styles.picker}
                selectedValue={lang}
            >
                {Object.values(LANGS).map(({ text, value }) => (
                    <Item
                        key={value}
                        label={formatMessage({ id: text })}
                        value={value}
                    />
                ))}
            </Picker>
        </View>
    )
}
