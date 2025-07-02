import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  loginContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginLogo: {
    width: 100,
    height: 100,
    borderRadius: 30,
  },
  loginContent: {
    margin: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    width: '90%',
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  loginInput: {
    paddingVertical: 10,
    backgroundColor: 'rgba(209, 209, 209, 0.5)',
    borderRadius: 30,
    marginVertical: 10,
  },
  loginContentButton: {
    alignItems: 'center',
  },
  loginButton: {
    backgroundColor: 'rgb(24, 235, 250)',
    borderRadius: 30,
    paddingVertical: 10,
    width: 180,
    marginTop: 20,
  },
  loginButtonText: {
    color: '#f9f9f9',
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    textShadowColor: 'gray',
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 4,
  },
  signup: {
    color: '#525FE1',
    marginTop: 10,
    textDecorationLine: 'underline',
    textAlign: 'center',
  },
  errorInput: {
    borderColor: 'red',
    borderWidth: 1,
  },
})
