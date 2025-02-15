import { View, Text } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'

import Toast from 'react-native-toast-message';


const RootLayout = () => {
  return (
    <>
    <Stack screenOptions={{headerShown:false}}>
        <Stack.Screen name="index"/>
        <Stack.Screen name="signup"/>
        <Stack.Screen name="login"/>
        <Stack.Screen name="verify_otp"/>
        <Stack.Screen name="hos_login"/>
        <Stack.Screen name="accept"/>
        <Stack.Screen name="doctor_homescreen"/>
        <Stack.Screen name="hospital_homescreen"/>
        <Stack.Screen name="patient_homescreen"/>
    </Stack>
    <Toast />
    </>
  )
}

export default RootLayout
