
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native'
import React, { useState, useEffect } from 'react'

import { View, Text,StyleSheet,Alert } from 'react-native'
import React, { useState } from 'react'

import { SafeAreaView } from 'react-native-safe-area-context'
import AntDesign from '@expo/vector-icons/AntDesign';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';
import OTPInput from "@codsod/react-native-otp-input";
import MyButton from '@/components/MyButton';

import { useLocalSearchParams, useRouter } from 'expo-router';
import axios from 'axios';
import { showToast } from '@/components/ToastUtils';

import { useRouter } from 'expo-router';



const verify_otp = () => {

    const [otp, setOTP] = useState("");

    // const [successMessage, setSuccessMessage] = useState("");
    const [timer, setTimer] = useState(59); // Timer starts from 59 seconds
    const [canResend, setCanResend] = useState(false);

    const router = useRouter();
    // const onLogin = () => {
    //     router.navigate("/login")
    // };
    const onBack =()=>{
        router.navigate("/signup")
      }

    useEffect(() => {
        if (timer > 0) {
            const interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
            return () => clearInterval(interval);
        } else {
            setCanResend(true); // Enable resend when timer reaches 0
        }
    }, [timer]);

    const { email } = useLocalSearchParams();

    const handleVerifyOtp = async () => {
        if (otp.length === 6) {
            try {
                const response = await axios.post("http://192.168.1.4:8080/core-api/api/v1/user/onboarding/verification", {
                    email,
                    otp,
                });

                if (response.status === 200) {
                    // setSuccessMessage("Sign-in Successfully ✅");
                    
                    router.push('/accept');
                    showToast('success', 'Signup Successful!');
                    // setTimeout(onLogin, 2000);
                } else {
                    Alert.alert('Error', 'Invalid OTP. Please try again.');
                }
            } catch (error: any) {
                console.error('OTP Verification Error:', error);
                Alert.alert('Error', error.response?.data || 'Failed to verify OTP');
            }
        } else {
            Alert.alert('Error', 'Please enter a valid 6-digit OTP.');
        }
    };

    const handleResendOtp = async () => {
        try {
            const response = await axios.post("http://192.168.1.4:8080/api/v1/auth/resend-otp", {
                email,
            });

            if (response.status === 200) {
                Alert.alert('Success', 'OTP has been resent to your email.');
                setTimer(59);         // Restart the timer
                setCanResend(false);  // Disable the resend button again
            } else {
                Alert.alert('Error', 'Failed to resend OTP. Please try again.');
            }
        } catch (error: any) {
            console.error('Resend OTP Error:', error);
            Alert.alert('Error', error.response?.data || 'Failed to resend OTP');
        }
    };





    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.head}>
                <TouchableOpacity onPress={onBack}>
                <AntDesign name="arrowleft" style={styles.backButton} />
                </TouchableOpacity>
                <Text style={styles.headTitle}>Verification Code</Text>
            </View>
            <View style={styles.body}>
                <Text style={styles.otpSendText}>
                    We’ve sent a 6 digit OTP to your email ID
                </Text>
                <OTPInput length={6} onOtpComplete={(txt: string) => setOTP(txt)} style={styles.otpContainer} inputStyle={styles.input_style} />
                <MyButton title={"Sign Up"} onPress={handleVerifyOtp} />
                {/* {successMessage ? (
                    <Text style={styles.successMessage}>{successMessage}</Text>
                ) : null} */}
            </View>
            {/* <View style={styles.resend}>
                <Text style={styles.otpSendText}>
                    We will resend code in <Text style={styles.counterText}>59 sec</Text>
                </Text>

            </View> */}
             <View style={styles.resendContainer}>
          {canResend ? (
            <TouchableOpacity onPress={handleResendOtp}>
              <Text style={styles.resendTextActive}>Resend Code</Text>
            </TouchableOpacity>
          ) : (
            <Text style={styles.resendText}>
              Resend code in <Text style={styles.timerText}>{timer} sec</Text>
            </Text>
          )}
        </View>

        </SafeAreaView>
    )
}


const styles = StyleSheet.create({
    container: {
        padding: moderateScale(20),
        flex: 1,
        paddingTop: verticalScale(10)
    },
    head: {
        flexDirection: "row",
        alignItems: "center",
        gap: scale(20)
    },
    backButton: {
        fontSize: moderateScale(24),
        color: "black",
        fontWeight: "bold",
    },
    successMessage: { color: 'green',
         fontSize: 18,
          marginTop: 20,
      fontWeight: 'bold' },

    headTitle: {
        fontSize: moderateScale(24),
        color: "black",
        fontWeight: "bold",
    },
    body: {
        alignItems: "center",
        gap: verticalScale(35),
        paddingTop: moderateScale(150)
    },
    counterText: {
        color: "skyblue"
    },
    otpSendText: {
        fontSize: moderateScale(16),
        fontWeight: "400"
    },
    input_style: {
        borderColor: "skyblue",
        borderRadius: moderateScale(15),
        height: verticalScale(50),
        width: scale(40),
    },
    otpContainer: {
        gap: scale(7)
    },
    resend: {
        alignItems: "center",
        paddingTop: moderateScale(30),
    },
    resendContainer: {
         marginTop: 20,
         alignItems: 'center' 
    },
  resendText: { 
    fontSize: 14, 
    color: '#777'
 },
  timerText: { fontWeight: 'bold', 
    color: '#333'
 },
  resendTextActive: { 
    color: '#007BFF', 
    fontSize: 16, 
    fontWeight: 'bold'
 },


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