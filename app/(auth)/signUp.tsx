import { router } from 'expo-router'
import { Button, Text, View } from 'react-native'

const signUp = () => {
  return (
    <View>
      <Text>signIn</Text>
      <Button title="Sign Up" onPress={() => router.push('/signIn')} />
    </View>
  )
}

export default signUp