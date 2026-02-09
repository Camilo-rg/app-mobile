import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  avatarContainer: {
    flex: 0.7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    marginLeft: 20,
    marginRight: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontSize: 18,
    color: '#333',
    fontWeight: 600,
    marginBottom: 10,
    marginTop: 0,
  },
  input: {
    fontSize: 16,
    borderRadius: 30,
    height: 40,
    //width: '100dvw',
    borderColor: '#ddd',
    backgroundColor: '#fff',
    textAlign: 'center',
  },
  dateContainer: {
    marginBottom: 20,
  },
  datePicker: {
    height: 40,
    borderRadius: 25,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 16,
    color: '#555',
    marginVertical: 'auto',
  },
  error: {
    color: 'red',
  },
})
