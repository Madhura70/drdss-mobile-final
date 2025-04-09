import React, { useState,useEffect } from 'react';
import {  View,  Text,  Image,  TouchableOpacity,  Pressable,  StyleSheet,  SafeAreaView,  useWindowDimensions,  ScrollView, Alert, } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { moderateScale, verticalScale } from 'react-native-size-matters';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Montserrat_100Thin, Montserrat_200ExtraLight, Montserrat_300Light, Montserrat_500Medium, Montserrat_600SemiBold } from "@expo-google-fonts/montserrat";
import { router } from 'expo-router';



const HomeScreen: React.FC = () => {
  const [isAvailable, setIsAvailable] = useState(false);
  const { width, height } = useWindowDimensions();
  const toggleSwitch = () => setIsAvailable((prev) => !prev);
  const [profileUpdate,setProfileUpdate]=useState(false);
  const [hospitalRegister,setHospitalRegister]=useState(false);


  const onAdd=()=>{
    router.navigate("/hospital_addrecords")
  }




  
    // useEffect(()=>{
    //   if(!profileUpdate){
    //   Alert.alert("Welcome!","Complete your Profile to unlock all the services",[{text:"Continue",onPress:()=>router.push("/")}]);
    // }},[profileUpdate]);

    // useEffect(()=>{
    //   if(!hospitalRegister){
    //   Alert.alert("Welcome!","Complete your document registration to unlock all the services",[{text:"Register",onPress:()=>router.push("/_sitemap")}]);
    // }},[hospitalRegister]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View>
          <Text style={[styles.welcomeText, { fontSize: moderateScale(width > 600 ? 28 : 22) }]}>
            Welcome User
          </Text>
          <Image
            source={require('@/assets/images/doctor.png')}
            style={[styles.image, { width: width * 1.0, height: height * 0.3 }]}
          />
        </View>

        {/* Buttons Section */}
        <View style={[styles.buttonContainer, { width: width > 600 ? '80%' : '90%' }]}>
          <TouchableOpacity style={styles.button}>
            <View style={styles.iconContainer}>
              <MaterialCommunityIcons name="stethoscope" size={moderateScale(40)} color="#18A0FB" />
            </View>
            <Text style={styles.buttonText}>Doorstep Requests</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={onAdd} >
            <View style={styles.iconContainer}>
              <MaterialCommunityIcons name="plus" size={moderateScale(40)} color="#18A0FB" />
            </View>
            <Text style={styles.buttonText}>Add Hospital Staff</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button}>
            <View style={styles.iconContainer}>
              <MaterialCommunityIcons name="clipboard-check-outline" size={moderateScale(40)} color="#18A0FB" />
            </View>
            <Text style={styles.buttonText}>View Hospital / Clinic Appointments</Text>
          </TouchableOpacity>
        </View>

        {/* Availability Toggle */}
        <View style={styles.availabilityContainer}>
          <Text style={styles.availabilityText}>Availability:</Text>
          <Pressable style={[styles.switch, isAvailable && styles.switchOn]} onPress={toggleSwitch}>
            <View style={[styles.thumb, isAvailable && styles.thumbOn]}>
              <Text style={styles.thumbText}>{isAvailable ? "ON" : "OFF"}</Text>
            </View>
          </Pressable>
        </View>
      </ScrollView>

      {/* Fixed Bottom Navigation Bar */}
      <View style={styles.bottomNav}>
        <TouchableOpacity>
          <Ionicons name="home-outline" size={moderateScale(28)} color="#007AFF" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="calendar-outline" size={moderateScale(28)} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="person-outline" size={moderateScale(28)} color="#000" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

// Styles optimized for responsiveness
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9',
    padding:20,
    // paddingTop:20,
    

  },
  scrollContainer: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingBottom: 20, // Space for footer
  },
  welcomeText: {
    alignItems:'flex-start',
    textAlign: 'left',
    alignSelf: "flex-start"
    
  },
  image: {
    marginVertical: 10,
    resizeMode: 'contain',
  },
  buttonContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  button: {
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    padding: moderateScale(20),
    marginVertical: verticalScale(3),
    margin: 'auto',
    borderRadius: moderateScale(10),
    height: '45%',
    width: '45%',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8
  },
  iconContainer: {
    // backgroundColor: '#EAF4FE',
    padding: moderateScale(15),
    borderRadius: moderateScale(15),
    marginBottom: verticalScale(10),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  buttonText: {
    fontSize: moderateScale(14),
    fontFamily: 'Montserrat-Medium',
    textAlign: 'center',
    color: "#6b7280",
  },
  availabilityContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#dcf1ff",
    padding: 15,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    marginVertical: 20,
    width: "60%",
    justifyContent: "center",
  },
  availabilityText: {
    fontSize: moderateScale(20),
    fontFamily: 'Montserrat-Medium',
  },
  switch: {
    width: 60,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#ccc",
    justifyContent: "center",
    paddingHorizontal: 5,
  },
  switchOn: {
    backgroundColor: "#007AFF",
  },
  thumb: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    left: 2,
  },
  thumbOn: {
    left: 30, // Moves to the right
  },
  thumbText: {
    fontSize: 10,
    fontWeight: "bold",
    color: "black",
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingVertical: verticalScale(10),
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: -2 },
    elevation: 2,
    height: 60,
    position: 'absolute',
    bottom: 0,
    left: 0,
  },
});

export default HomeScreen;