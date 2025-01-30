import { View, Text, Image, TextInput, Alert, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import MyButton from '@/components/MyButton'
import { useRouter } from 'expo-router';
import { Montserrat_100Thin, Montserrat_200ExtraLight, Montserrat_300Light, Montserrat_500Medium, Montserrat_600SemiBold } from "@expo-google-fonts/montserrat";
import { scale, verticalScale, moderateScale, moderateVerticalScale } from 'react-native-size-matters';
import { SafeAreaView } from 'react-native-safe-area-context';


const Signup = () => {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const router = useRouter();
  const onVerify = () => {
    router.navigate("/verify_otp")
  };

  const handleSignup = () => {
    if (name && email && password) {
      Alert.alert('Success', 'Signup Successful!');
      onVerify();
    } else {
      Alert.alert('Error', 'Please fill in all fields');
    }
  };




  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.Signup_text}>Let's Sign Up</Text>
        <Text style={styles.account_text}>Create Account</Text>
      </View>
      <View style={styles.body}>
        <Text>Name *</Text>
        <TextInput value={name} onChangeText={setName} style={styles.element_input} />
        <Text>Email ID *</Text>
        <TextInput value={email} onChangeText={setEmail} keyboardType='email-address' style={styles.element_input} />
        <Text>Password *</Text>
        <TextInput value={password} onChangeText={setPassword} secureTextEntry style={styles.element_input} />
      </View>
      <View style={styles.login}>
        <MyButton title={"Sign Up"} onPress={handleSignup} />
      </View>
      <View>
        <Text style={styles.or_text}>-------------or------------</Text>
      </View>
      <View style={styles.footer}>
        <Image source={require("@/assets/images/Google.jpg")} style={styles.footer_image} />
        <Image source={require("@/assets/images/Facebook.jpg")} style={styles.footer_image} />
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white"
  },
  header: {
    alignItems: "center",
    paddingVertical: moderateScale(25),
    gap: moderateScale(35),
  },
  Signup_text: {
    fontSize: moderateScale(25),
  },
  account_text: {
    fontSize: moderateScale(40),
  },
  body: {
    padding: moderateScale(20),
    gap: moderateScale(15)
  },
  element_input: {
    borderWidth: moderateScale(1),
    paddingHorizontal: moderateScale(20),
    paddingVertical: moderateScale(10),
    borderRadius: moderateScale(10)
  },
  login: {
    alignItems: "center",
    paddingVertical: moderateScale(20)
  },
  or_text: {
    marginHorizontal: 'auto',
    paddingVertical: verticalScale(10)
  },
  footer: {
    flexDirection: "row",
    marginHorizontal: "auto",
  },
  footer_image: {
    width: scale(100),
    height: verticalScale(80)
  }
})

export default Signup