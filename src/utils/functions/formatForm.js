export const formatForm = value => {
    const formData = new FormData()

    formData.append('avatar', value.avatar)

    const extractAndAppendSubJsonToFormData = (parentKey, value) => {
        Object.entries(value).forEach(item => {
            formData.append(`${parentKey}[${item[0]}]`, item[1])
        })
    }

    Object.entries(value).forEach(item => {
        if (typeof item[1] === 'object' && item[0] !== 'avatar')
            //caso complejo, diferente a file
            extractAndAppendSubJsonToFormData(item[0], item[1])
        // caso de objectos simples
        else formData.append(item[0], item[1])
    })

    /*    console.log('here ==>', formData)
     */
    return formData._parts
}
