import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  avatarContainer: {
    flex: 0.7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    flexGrow: 1,
    margin: 20,
    alignItems: 'center',
    marginTop: 5,
  },
  scrollView: {
    flex: 1,
  },
  label: {
    marginTop: 10,
    fontSize: 16,
    color: '#333',
    fontWeight: 600,
    marginBottom: 10,
  },
  input: {
    fontSize: 16,
    borderRadius: 30,
    height: 40,
    borderColor: '#ddd',
    backgroundColor: '#fff',
    textAlign: 'left',
    paddingHorizontal: 14,
    width: '100%',
  },
  dateContainer: {
    marginBottom: 20,
    width: '100%',
  },
  datePicker: {
    height: 40,
    borderRadius: 25,
    backgroundColor: '#fff',
    alignItems: 'center',
    width: '100%',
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
