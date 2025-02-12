import { View, Text } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
//hello
const RootLayout = () => {
  return (
    <>
    <Stack screenOptions={{headerShown:false}}>
        <Stack.Screen name="index"/>
        <Stack.Screen name="signup"/>
        <Stack.Screen name="login"/>
        <Stack.Screen name="verify_otp"/>
        <Stack.Screen name="patient_home_screen"/>
        
        
        
    </Stack>
    <StatusBar backgroundColor='white' style='dark'/>
    </>
  )
}

export default RootLayout