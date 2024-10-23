import { Toast, ALERT_TYPE } from 'react-native-alert-notification'

const infoMessage = description =>
    Toast.show({
        type: ALERT_TYPE.WARNING,
        title: 'Message',
        textBody: description,
    })

const successMessage = description =>
    Toast.show({
        type: ALERT_TYPE.SUCCESS,
        title: 'Success',
        textBody: description,
    })

const warningMessage = description =>
    Toast.show({
        type: ALERT_TYPE.WARNING,
        title: 'Message',
        textBody: description,
    })

const errorMessage = error =>
    Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Error',
        textBody: error?.response
            ? error.response.data.message
            : error?.message || error,
    })

export { infoMessage, successMessage, warningMessage, errorMessage }
