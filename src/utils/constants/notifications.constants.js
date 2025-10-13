import { formatMessage } from '../functions/translations'

const AUTO_CLOSE = 4000

const TYPE_NOTIFICATION = {
  info: formatMessage({ id: 'text.info' }),
  danger: formatMessage({ id: 'text.danger' }),
  success: formatMessage({ id: 'text.success' }),
  warning: formatMessage({ id: 'text.warning' }),
}

export { AUTO_CLOSE, TYPE_NOTIFICATION }
