
import React, { Profiler, useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Montserrat_100Thin, Montserrat_200ExtraLight, Montserrat_300Light, Montserrat_500Medium, Montserrat_600SemiBold } from "@expo-google-fonts/montserrat";
import { MaterialCommunityIcons } from '@expo/vector-icons';
import axios from 'axios';
import { router } from 'expo-router';
import { useRoute } from '@react-navigation/native';
import { Modal } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width, height } = Dimensions.get('window');

// Dynamically adjust icon size based on screen width
const iconSize = width * 0.12; // 12% of screen width
const buttonSize = width * 0.4; // 40% of screen width

const HomeScreen: React.FC = () => {

  const [profileUpdate, setProfileUpdate] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);


  const onSelection=()=>{
    router.navigate("/doctorselection")
  }
 
  

  useEffect(() => {
    const checkProfileStatus = async () => {
        try {
            // await AsyncStorage.flushGetRequests(); // Ensure fresh read
            const isIncomplete = await AsyncStorage.getItem("profileIncomplete");
            console.log("Profile incomplete status:", isIncomplete); // Debugging log

            if (isIncomplete === "true") {
              console.log("Showing modal: profile is incomplete");
              setModalVisible(true);
            } else {
              console.log("Hiding modal: profile is complete");
                setModalVisible(false);
            }
        } catch (error) {
            console.error("Error checking profile status:", error);
        }
    };

    checkProfileStatus();
},); // Re-run when refresh changes



  return (
    <View style={styles.container}>
      <Modal visible={modalVisible} transparent={true} animationType="slide">
        <View style={styles.popup}>
          <View style={styles.popupContent}>
            <Text style={styles.popupTitle}>Welcome</Text>
            <Text style={styles.popupText}>Complete your Profile to unlock all the services</Text>
            <TouchableOpacity style={styles.closeButton} onPress={() => router.push('/profile')}>
              <Text style={styles.closeButtonText}>Continue</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Text style={styles.welcomeText}>Welcome User</Text>


      <Image source={require('@/assets/images/doctor.png')} style={styles.image} />


      {/* Responsive Grid Layout for Buttons */}
      <View style={styles.gridContainer}>
        <View style={styles.row}>
          <TouchableOpacity style={styles.button} onPress={onSelection}>
            <View style={styles.iconWrapper}>
              <MaterialCommunityIcons name="stethoscope" size={iconSize} color="#18A0FB" />
            </View>
            <Text style={styles.buttonText}>Doctor Doorstep Service</Text>
            {/* hello  */}

          </TouchableOpacity>

          <TouchableOpacity style={styles.button}>
            <View style={styles.iconWrapper}>
              <Ionicons name="document-text" size={iconSize} color="#18A0FB" />
            </View>
            <Text style={styles.buttonText}>Prescription</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity style={styles.button}>
            <View style={styles.iconWrapper}>
              <Ionicons name="calendar-outline" size={iconSize} color="#18A0FB" s />
            </View>
            <Text style={styles.buttonText}>Clinic Visit Appointment</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Responsive Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="home-outline" size={iconSize * 0.6} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="calendar-outline" size={iconSize * 0.6} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/profilescreen')}>
          <Ionicons name="person-outline" size={iconSize * 0.6} color="#000" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FD',
    // alignItems: 'center',
    paddingTop: height * 0.06, // 5% of screen height
  },
  welcomeText: {
    fontSize: width * 0.06, // Responsive font size
    fontWeight: "500",
    paddingLeft: height * 0.02,
    marginBottom: height * 0.01,
    marginTop: height * 0.02,
    alignItems: "flex-start",
    textAlign: "left", // Adjust spacing dynamically
  },

  image: {
    width: width * 0.90,
    height: height * 0.30, // Adjust height dynamically
    borderRadius: 10,
    marginBottom: height * 0.01,
    marginTop: height * 0.02,
    alignSelf: 'center',

  },
  gridContainer: {
    alignItems: 'center',
    marginTop: height * 0.01,
    flex: 1, // Takes remaining space
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  button: {
    width: buttonSize,
    height: buttonSize,
    backgroundColor: 'white',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    // color:"#18A0FB",
    margin: width * 0.03, // Adjust margin dynamically
  },
  buttonText: {
    fontSize: width * 0.04, // Responsive text size
    fontWeight: '500',
    textAlign: 'center',
    marginTop: height * 0.01,
    color: "#677294",
  },
  popup: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  popupContent: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    width: "80%",
    alignItems: "center",
  },
  popupTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  popupText: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 10,
  },
  closeButton: {
    backgroundColor: "#18A0FB",
    padding: 15,
    paddingHorizontal: 40,
    borderRadius: 5,
    marginTop: 10,
  },
  closeButtonText: {
    color: "#fff",
  },
  iconWrapper: {
    color: "#18A0FB",
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: width * 0.02, // Dynamic padding
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },

  bottomNav: {
    width: '100%',
    height: height * 0.08, // 8% of screen height
    backgroundColor: 'white',
    // color:"#18A0FB"
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',

  },
  navItem: {
    color: "#18A0FB",
    alignItems: 'center',
    justifyContent: 'center',
    padding: width * 0.02, // Adjust padding dynamically
  },
});
export default HomeScreen;

