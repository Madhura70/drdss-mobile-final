import { View, Text,StyleSheet,Alert } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import AntDesign from '@expo/vector-icons/AntDesign';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';
import OTPInput from "@codsod/react-native-otp-input";
import MyButton from '@/components/MyButton';
import { useRouter } from 'expo-router';


const verify_otp = () => {

    const [otp, setOTP] = useState("");

    const router = useRouter();
      const onLogin = () => {
        router.navigate("/login")
      };

    const handleSignup = () => {
        if (otp) {
          Alert.alert('Success', 'By using this application, you agree to our Terms of Use & Privacy Policy. Please read them carefully before proceeding.');
          onLogin();
        } else {
          Alert.alert('Error', 'Please fill in all fields');
        }
      };




  return (
    <SafeAreaView style={styles.container}>
        <View style={styles.head}>
        <AntDesign name="arrowleft" style={styles.backButton} />
         <Text style={styles.headTitle}>Verification Code</Text>
        </View>
        <View style={styles.body}>
            <Text style={styles.otpSendText}>
            We’ve sent a 6 digit OTP to your email ID
            </Text>
            <OTPInput length={6} onOtpComplete={(txt: string) => setOTP(txt)} style={styles.otpContainer} inputStyle={styles.input_style} />
            <MyButton title={"Sign Up"} onPress={handleSignup} />
        </View>
        <View style={styles.resend}>
        <Text style={styles.otpSendText}>
            We will resend code in <Text style={styles.counterText}>59 sec</Text>
         </Text>
            
        </View>
    </SafeAreaView>
  )
}


const styles=StyleSheet.create({
    container:{
        padding:moderateScale(20),
        flex:1,
        paddingTop: verticalScale(10)
    },
    head:{
        flexDirection:"row",
        alignItems:"center",
        gap:scale(20)
    },
    backButton:{
        fontSize:moderateScale(24),
        color:"black",
        fontWeight:"bold",
    },
    headTitle:{
        fontSize:moderateScale(24),
        color:"black",
        fontWeight:"bold",
    },
    body:{
        alignItems:"center",
        gap:verticalScale(35),
        paddingTop:moderateScale(150)
    },
    counterText:{
        color:"skyblue"
    },
    otpSendText:{
        fontSize:moderateScale(16),
        fontWeight:"400"
    },
    input_style:{
        borderColor:"skyblue",
        borderRadius: moderateScale(15),
        height:verticalScale(50),
        width:scale(40),
    },
    otpContainer:{
        gap:scale(7)
    },
    resend:{
        alignItems:"center",
        paddingTop:moderateScale(30),
    }




})

export default verify_otp