import * as Yup from 'yup'
//import { TFunction } from 'i18next'

//import { formatMessage } from '../../../utils/functions/translations'

/* const userName =  */

export const createLoginSchema = formatMessage => {
  return Yup.object().shape({
    username: Yup.string()
      .label('username')
      .min(
        2,
        formatMessage({
          id: 'text.minLengthObj',
          objVars: { field: formatMessage({ id: 'text.username' }), min: 2 },
        }),
      )
      .max(
        45,
        formatMessage({
          id: 'text.maxLengthObj',
          objVars: { field: formatMessage({ id: 'text.username' }), max: 45 },
        }),
      )
      .required(
        formatMessage({
          id: 'text.requiredFieldObj',
          objVars: { field: formatMessage({ id: 'text.username' }) },
        }),
      ),
    password: Yup.string()
      .label('password')
      .min(
        2,
        formatMessage({
          id: 'text.minLengthObj',
          objVars: { field: formatMessage({ id: 'text.password' }), min: 2 },
        }),
      )
      .max(
        45,
        formatMessage({
          id: 'text.maxLengthObj',
          objVars: { field: formatMessage({ id: 'text.password' }), max: 45 },
        }),
      )
      .required(
        formatMessage({
          id: 'text.requiredFieldObj',
          objVars: { field: formatMessage({ id: 'text.password' }) },
        }),
      ),
  })
}
