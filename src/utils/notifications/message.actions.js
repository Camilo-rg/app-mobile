import { Toast, ALERT_TYPE } from 'react-native-alert-notification'

import {
  TYPE_NOTIFICATION,
  AUTO_CLOSE as autoClose,
} from '../constants/notifications.constants'

const infoMessage = (title = TYPE_NOTIFICATION.info, textBody = null) =>
  Toast.show({ type: ALERT_TYPE.WARNING, title, textBody, autoClose })

const successMessage = (title = TYPE_NOTIFICATION.success, textBody = null) =>
  Toast.show({ type: ALERT_TYPE.SUCCESS, title, textBody, autoClose })

const warningMessage = (title = TYPE_NOTIFICATION.warning, textBody = null) =>
  Toast.show({ type: ALERT_TYPE.WARNING, title, textBody, autoClose })

const errorMessage = (title = TYPE_NOTIFICATION.danger, textBody = null) =>
  Toast.show({ type: ALERT_TYPE.DANGER, title, textBody, autoClose })

export { infoMessage, successMessage, warningMessage, errorMessage }
