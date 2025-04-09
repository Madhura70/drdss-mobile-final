
import { View, Text, Image, TextInput, Alert, StyleSheet, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import MyButton from '@/components/MyButton'
import { useRouter } from 'expo-router';
import AntDesign from '@expo/vector-icons/AntDesign';
import { Montserrat_100Thin, Montserrat_200ExtraLight, Montserrat_300Light, Montserrat_500Medium, Montserrat_600SemiBold } from "@expo-google-fonts/montserrat";
import { scale, verticalScale, moderateScale, moderateVerticalScale } from 'react-native-size-matters';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from "axios"
import { useLocalSearchParams } from 'expo-router';
import { showToast } from '@/components/ToastUtils';
import { Ionicons } from '@expo/vector-icons'; 
import apiClient from '@/constant/apiConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Signup = () => {

  const { role } = useLocalSearchParams();
  const [fullName, setfullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
   const [showPassword, setShowPassword] = useState(false);


  const router = useRouter();
  
  const onAgree=()=>{
    router.navigate("/accept")
  }
  const onBack =()=>{
    router.navigate("/")
  }
  


  const handleSignup = async () => {
    if (!fullName || !email || !password) {
        Alert.alert("Error", "All fields are required");
        return;
    }
   
    
      try {
        const response = await apiClient.post("/v1/user/onboarding/signup", {
          fullName,
          email,
          password,
          role: role
        });
    
        if (response.status === 200) {
          // Clear previous profile data before storing new one
          await AsyncStorage.removeItem("profileData");

          // Store new profile data
          await AsyncStorage.setItem("profileData", JSON.stringify({ fullName, email }));

          // Ensure email is stored under the correct key
          await AsyncStorage.setItem("userEmail", email);
          
          console.log("Stored fullName:", fullName);
          console.log("Stored email:", email);
          router.push(`/verify_otp?email=${encodeURIComponent(email)}`);
          showToast('success', 'Enter the OTP!');
    
          // Navigate to profile edit with fullName and email
        }  else {
          // Alert.alert("Error", response.data.message || "Signup failed");
          showToast('error', 'Signup Failed!');
        }
      } catch (error: any) {
        console.error("Signup error:", error);
        // Alert.alert("Error", error.response?.data?.message || error.message);
        showToast('error', 'Signup Error');
      }
    };
  

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>

        <View style={styles.backhorizontal}>
          <TouchableOpacity onPress={onBack} style={styles.back}>
          <AntDesign name="arrowleft" style={styles.backButton} />
          </TouchableOpacity>
        <Text style={styles.Signup_text}>Let's Sign Up</Text>
        </View>
        <Text style={styles.account_text}>Create Account</Text>
      </View>
      <View style={styles.body}>
        <Text>Name *</Text>
        <TextInput value={fullName} onChangeText={setfullName} style={styles.element_input} />
        <Text>Email ID *</Text>
        <TextInput value={email} onChangeText={setEmail} keyboardType='email-address' style={styles.element_input} />
        <Text>Password *</Text>
        <View style={styles.inputContainer}>
        <TextInput value={password} onChangeText={setPassword} secureTextEntry={!showPassword} style={styles.input} />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Ionicons
            name={showPassword ? 'eye-off' : 'eye'} // Toggle icon
            size={24}
            color="gray"
          />
          </TouchableOpacity>
        </View>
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
  backhorizontal: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%", 
    paddingHorizontal: moderateScale(16),
  },
  back: {
    alignSelf: "flex-start",
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: moderateScale(1),
    paddingHorizontal: moderateScale(20), 
    paddingVertical: moderateScale(2), 
    borderRadius: moderateScale(10) 
  },
  backButton:{
    fontSize:moderateScale(24),
    color:"black",
    fontWeight:"bold",
},
  Signup_text: {
    fontSize: moderateScale(25),
    textAlign: "center",
    flex: 1, 
  },
  input: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 5,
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

 

