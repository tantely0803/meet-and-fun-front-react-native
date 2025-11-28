import { View, Text } from 'react-native'
import React, { useLayoutEffect } from 'react';
import LoginForm from '../components/LoginForm'
import KeyboardScrollView from "../components/KeyboardScrollView";
import { Image } from "react-native-elements"
import { StatusBar } from "expo-status-bar"
const LoginScreen = (props) => {
  const { navigation } = props
  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: false
    });
  }, [navigation]);

  return (
    <KeyboardScrollView>
      <View className="flex-1 mt-20 items-center justify-center rounded-tl-lg rounded-tr-lg bottom-10  space-y-10">
        <Image source={require('../assets/icon.png')} style={{ width: 200, height: 200 }} className="mt-20" />
        <Text className="text-3xl text-blue-800 font-semibold">Meet and Fun</Text>
        <View className="mt-20">
          <LoginForm navigation={navigation} />
        </View>
      </View>
      <StatusBar style="auto" />
    </KeyboardScrollView>
  )
}

export default LoginScreen