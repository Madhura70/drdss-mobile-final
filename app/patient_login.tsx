import { View, Text, Image, TextInput, Alert, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import MyButton from '@/components/MyButton';
import { useRouter } from 'expo-router';
import AntDesign from '@expo/vector-icons/AntDesign';
import { Ionicons } from '@expo/vector-icons';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { SafeAreaView } from "react-native-safe-area-context";
import apiClient from '@/constant/apiConfig';
import { showToast } from '@/components/ToastUtils';
import AsyncStorage from "@react-native-async-storage/async-storage";


const patient_login = () => {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const onBack = () => {
    router.push("/");
  };

  const handleRoleSelection = async () => {
    try {
      await AsyncStorage.setItem("selectedRole", "Patient"); // Ensure it is stored
      console.log("Role set to:", "Patient"); // Debugging log
      router.push(`/signup?role=Patient`);
    } catch (error) {
      console.error("Error storing role:", error);
    }
  };
  

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "All fields are required");
      return;
    }

    try {
      const response = await apiClient.post("/v1/user/onboarding/login", {
        email,
        password,
      });

      if (response.status === 200) {
        await AsyncStorage.setItem("userEmail", email);
        console.log("Email stored successfully:", email);

        await AsyncStorage.setItem("profileData", JSON.stringify({ email }));
          router.push(`/patient_homescreen?email=${encodeURIComponent(email)}`);
        
      } else {
        // Alert.alert("Error", response.data.message || "Login failed");
        showToast('error', 'Please Enter the username and password correctly');
      }
    } catch (error: any) {
      console.error("Login error:", error);
      // Alert.alert("Error", error.response?.data?.message || error.message);
      showToast('error', 'Login Error!');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.backhorizontal}>
          <TouchableOpacity onPress={onBack} style={styles.back}>
            <AntDesign name="arrowleft" style={styles.backButton} />
          </TouchableOpacity>
          <Text style={styles.loginIn_text}>Let's Log In</Text>
        </View>
        <Text style={styles.welcome_text}>Welcome</Text>
      </View>

      <View style={styles.body}>
        <Text>Email ID *</Text>
        <TextInput value={email} onChangeText={setEmail} keyboardType="email-address" style={styles.element_input} />

        <Text>Password *</Text>
        <View style={styles.inputContainer}>
          <TextInput value={password} onChangeText={setPassword} secureTextEntry={!showPassword} style={styles.input} />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons name={showPassword ? "eye-off" : "eye"} size={24} color="gray" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.login}>
        <MyButton title="Login" onPress={handleLogin} />
        <Text>Don't have an account?{' '}<Text onPress={() => handleRoleSelection()} style={{ color: '#18A0FB' }}>Create Account</Text></Text>
      </View>
      <View>
        <Text style={styles.or_text}>-------------or------------</Text>
      </View>
      <View style={styles.footer}>
        <Image source={require("@/assets/images/Google.jpg")} style={styles.footer_image} />
        <Image source={require("@/assets/images/Facebook.jpg")} style={styles.footer_image} />
      </View>
    </SafeAreaView>
  );
};



const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: "white",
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
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: moderateScale(1),
    paddingHorizontal: moderateScale(20),
    paddingVertical: moderateScale(2),
    borderRadius: moderateScale(10)
  },
  input: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 5,
  },
  back: {
    alignSelf: "flex-start"
  },
  loginIn_text: {
    fontSize: moderateScale(25),
    textAlign: "center",
    flex: 1,
  },
  welcome_text: {
    fontSize: moderateScale(45),
  },
  body: {
    padding: moderateScale(20),
    gap: moderateScale(15)
  },

  backButton: {
    fontSize: moderateScale(24),
    color: "black",
    fontWeight: "bold",
  },

  element_input: {
    borderWidth: moderateScale(1),
    paddingHorizontal: moderateScale(20),
    paddingVertical: moderateScale(10),
    borderRadius: moderateScale(10)
  },
  body_forget: {
    alignItems: "flex-end",
    marginRight: moderateScale(22),
  },
  body_forget_text: {

    color: "#18A0FB"

  },
  login: {
    alignItems: "center",
    gap: moderateScale(15),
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

export default patient_login;

