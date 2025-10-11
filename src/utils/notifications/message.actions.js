import { Toast, ALERT_TYPE } from 'react-native-alert-notification'

const infoMessage = (title = 'Message', textBody = null) =>
  Toast.show({ type: ALERT_TYPE.WARNING, title, textBody })

const successMessage = (title = 'Success', textBody = null) =>
  Toast.show({ type: ALERT_TYPE.SUCCESS, title, textBody })

const warningMessage = (title = 'Warning', textBody = null) =>
  Toast.show({ type: ALERT_TYPE.WARNING, title, textBody })

const errorMessage = (title = 'Danger', textBody = null) =>
  Toast.show({ type: ALERT_TYPE.DANGER, title, textBody })

export { infoMessage, successMessage, warningMessage, errorMessage }
