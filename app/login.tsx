import { View, Text, Image, TextInput, Alert,StyleSheet ,TouchableOpacity} from 'react-native'
import React, { useState } from 'react'
import MyButton from '@/components/MyButton'
import { useRouter } from 'expo-router'
import { scale, verticalScale, moderateScale, moderateVerticalScale } from 'react-native-size-matters';
import { SafeAreaView } from "react-native-safe-area-context";
import {Eye,EyeOff} from 'lucide-react-native'


const Login = () => {

  const router = useRouter();
  const onSignup = () => {
    router.navigate("/signup")
  };
  const onDoctor = () => {
    router.navigate("/doctor_home")
  };


  const  onDoctor = () => {
    router.navigate("/Registration");
  };
  const [email, setEmail] = useState('');
  const [password,setPassword]=useState('');


  const [loginMessage, setLoginMessage] = useState('');

  const handleLogin = () => {
    if (email === 'test@example.com' && password === 'password123') {
      Alert.alert('Success', 'Login Successful!'); onDoctor();
    } else {
      Alert.alert('Error', 'Invalid Credentials');
    }
  };

  
  

  // const handleLogin = () => {
  //   if (email === 'test@example.com' && password === 'password123') {
  //     setLoginMessage('Login Successful!');
  //   } else {
  //     setLoginMessage('Invalid Credentials');
  //   }
  // };



  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
         <Text style={styles.loginIn_text}>Let's Login In</Text>
         <Text style={styles.welcome_text}>Welcome</Text>
      </View>
      <View style={styles.body}>
      <Text>Email ID *</Text>
        <TextInput value={email} onChangeText={setEmail} keyboardType='email-address' style={styles.element_input} />
        <Text>Password *</Text>
        <TextInput value={password} onChangeText={setPassword} secureTextEntry style={styles.element_input} />
      </View>
      <View style={styles.body_forget}>
        <Text style={styles.body_forget_text}>Forget Password?</Text>
      </View>
      <View style={styles.login}>
      <MyButton title={"Login"} onPress={handleLogin} />
      <Text>Don't have an account?{' '}<Text onPress={onSignup} style={{ color: 'skyblue' }}>Create Account</Text></Text>
      </View>
      <View>
        <Text style={styles.or_text}>-------------or------------</Text>
      </View>
      <View style={styles.footer}>
        <Image source={require("@/assets/images/Google.jpg")} style={styles.footer_image}/>
        <Image source={require("@/assets/images/Facebook.jpg")} style={styles.footer_image}/>
      </View>
    </SafeAreaView>
  )
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white"
  },
  header:{
    alignItems:"center",
    paddingVertical: moderateScale(25),
    gap:moderateScale(35),
  },
  loginIn_text:{
    fontSize:moderateScale(25),
  },
  welcome_text:{
    fontSize:moderateScale(45),
  },
  body:{
    padding:moderateScale(20),
    gap:moderateScale(15)
  },
  element_input:{
    borderWidth: moderateScale(1),
    paddingHorizontal: moderateScale(20), 
    paddingVertical: moderateScale(10), 
    borderRadius: moderateScale(10) 
  },
  body_forget:{
    alignItems:"flex-end",
    marginRight:moderateScale(22),
  },
  body_forget_text:{
    color:"skyblue"
  },
  login:{
    alignItems:"center",
    gap:moderateScale(15),
    paddingVertical:moderateScale(20)
  },
  or_text:{
    marginHorizontal:'auto',
    paddingVertical:verticalScale(10)
  },
  footer:{
    flexDirection: "row",
    marginHorizontal:"auto",
  },
  footer_image:{
    width:scale(100),
    height:verticalScale(80)
  }
})

export default Login;