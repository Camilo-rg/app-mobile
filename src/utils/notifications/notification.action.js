import { ALERT_TYPE, Dialog } from 'react-native-alert-notification'

const successNotification = textBody => {
    Dialog.show({
        type: ALERT_TYPE.SUCCESS,
        title: 'Success',
        textBody,
        button: 'close',
    })
}
const errorNotification = error => {
    Dialog.show({
        type: ALERT_TYPE.DANGER,
        title: 'Error',
        textBody: error,
        button: 'close',
    })
}

const infoNotification = description => {
    Dialog.show({
        type: ALERT_TYPE.WARNING,
        title: 'Alerta',
        textBody: description,
        button: 'close',
    })
}

export { successNotification, errorNotification, infoNotification }
