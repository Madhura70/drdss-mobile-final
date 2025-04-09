import React, { useState, useEffect } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, Pressable, Animated, Alert } from "react-native";
import { AntDesign } from "@expo/vector-icons";
import { router } from "expo-router";
import { Modal } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";



const DoctorScreen: React.FC = () => {
  const [isAvailable, setIsAvailable] = useState<boolean>(false);
  const toggleTranslate = new Animated.Value(isAvailable ? 22 : 0);
  const [modalVisible, setModalVisible] = useState(false);
  const [registerVisible, setRegisterVisible] = useState(false);


  const onBack = () => {
    router.navigate("/profile")
  }

  const onNext = () => {
    router.navigate("/doctorselection")
  }

  const onAppointment = () => {
    router.navigate("/doctor_appointment")
  }

  // useEffect(() => {
  //   const checkProfileStatus = async () => {
  //     try {
  //       // await AsyncStorage.flushGetRequests(); // Ensure fresh read
  //       const isIncomplete = await AsyncStorage.getItem("profileIncomplete");
  //       console.log("Profile incomplete status:", isIncomplete); // Debugging log

  //       if (isIncomplete === null || isIncomplete === "true") {
  //         console.log("Showing modal: profile is incomplete");
  //         setModalVisible(true);
  //       } else {
  //         console.log("Hiding modal: profile is complete");
  //         setModalVisible(false);
  //       }
  //     } catch (error) {
  //       console.error("Error checking profile status:", error);
  //     }
  //   };

  //   checkProfileStatus();
  // },); // Re-run when refresh changes



  const toggleSwitch = () => {
    Animated.timing(toggleTranslate, {
      toValue: isAvailable ? 0 : 22,
      duration: 200,
      useNativeDriver: false,
    }).start();
    setIsAvailable(!isAvailable);
  };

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
      <Modal visible={registerVisible} transparent={true} animationType="slide">
        <View style={styles.popup}>
          <View style={styles.popupContent}>
            <Text style={styles.popupTitle}>Welcome</Text>
            <Text style={styles.popupText}>Complete your Profile to unlock all the services</Text>
            <TouchableOpacity style={styles.closeButton} onPress={() => router.push('/doctor_registrations')}>
              <Text style={styles.closeButtonText}>Registration</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      {/* Header */}
      <Text style={styles.headerText}>Welcome User</Text>

      {/* Image Section */}
      <View style={styles.imageContainer}>
        <Image source={require("@/assets/images/doctor.png")} style={styles.image} />
      </View>

      {/* Icon Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.iconButton} onPress={onNext}>
          <View style={styles.iconWrapper}>
            <AntDesign name="medicinebox" size={30} color="#5dbcfb" />
          </View>
          <Text style={styles.iconButtonText}>Doorstep Requests</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconButton}>
          <View style={styles.iconWrapper}>
            <AntDesign name="calendar" size={30} color="#5dbcfb" />
          </View>
          <Text style={styles.iconButtonText}>View Hospital / Clinic Appointments</Text>
        </TouchableOpacity>
      </View>

      {/* Availability Toggle */}
      <View style={styles.availabilityContainer}>
        <Text style={styles.availabilityText}>Availability :</Text>
        <Pressable style={[styles.switch, isAvailable && styles.switchOn]} onPress={toggleSwitch}>
          <Animated.View
            style={[
              styles.thumb,
              { transform: [{ translateX: toggleTranslate }] },
              isAvailable && styles.thumb,
            ]}
          >
            <Text style={styles.thumbText}>{isAvailable ? "ON" : "NO"}</Text>
          </Animated.View>
        </Pressable>
      </View>

      {/* Bottom Navigation */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.footerButton}>
          <AntDesign name="home" size={25} color="black" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.footerButton} onPress={onAppointment}>
          <AntDesign name="calendar" size={25} color="black" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.footerButton} onPress={onBack}>
          <AntDesign name="user" size={25} color="black" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    paddingTop: 60,
  },
  headerText: {
    fontSize: 25,
    fontWeight: "400",
    marginBottom: 0,
    alignSelf: "flex-start",
    marginLeft: 20,
  },
  imageContainer: {
    width: "100%",
    alignItems: "center",
    marginBottom: 0,
  },
  image: {
    width: "90%",
    height: 300,
    resizeMode: "contain",
  },
  buttonContainer: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    gap: 15,
  },
  iconButton: {
    width: "85%",
    height: 130,
    backgroundColor: "white",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    marginVertical: 5,
  },
  iconWrapper: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    marginBottom: 10,
  },
  iconButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#6b7280",
    textAlign: "center",
  },
  availabilityContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#dcf1ff",
    padding: 20,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    marginVertical: 20,
    width: "60%",
    minHeight: 30,
    justifyContent: "center",
  },
  availabilityText: {
    fontSize: 20,
    marginRight: 10,
    fontWeight: "400",
    justifyContent: "center",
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
  switch: {
    width: 60,
    height: 30,
    borderRadius: 50,
    backgroundColor: "#555",
    padding: 2,
    justifyContent: "center",
    position: "relative",
  },
  switchOn: {
    backgroundColor: "#4CAF50",
  },
  thumb: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    left: 2,
  },
  thumbText: {
    fontSize: 10,
    fontWeight: "bold",
    color: "black",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    height: 80,
    position: "absolute",
    bottom: 0,
    backgroundColor: "white",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    fontWeight: 400,
  },
  footerButton: {
    padding: 10,
  },
});

export default DoctorScreen;