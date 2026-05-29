import { router } from 'expo-router'
import { Button, Text, View } from 'react-native'

const SignIn = () => {
  return (
    <View>
      <Text>signIn</Text>
      <Button title="Sign In" onPress={() => router.push('/signUp')} />
    </View>
  )
}

export default SignIn