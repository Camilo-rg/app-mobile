import { useTranslation } from 'react-i18next'

export const useIntl = () => {
    const { t, i18n } = useTranslation()

    const formatMessage = ({ id, objVars }) => (objVars ? t(id, objVars) : t(id))

    return { formatMessage, lng: i18n.language }
}

export default useIntl
