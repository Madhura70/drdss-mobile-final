import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, Pressable, Animated } from "react-native";
import { AntDesign } from "@expo/vector-icons";

const DoctorScreen: React.FC = () => {
  const [isAvailable, setIsAvailable] = useState<boolean>(false);
  const toggleTranslate = new Animated.Value(isAvailable ? 22 : 0);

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
      {/* Header */}
      <Text style={styles.headerText}>Welcome User</Text>

      {/* Image Section */}
      <View style={styles.imageContainer}>
        <Image source={require("@/assets/images/doctor.png")} style={styles.image} />
      </View>

      {/* Icon Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.iconButton}>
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
        <TouchableOpacity style={styles.footerButton}>
          <AntDesign name="calendar" size={25} color="black" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.footerButton}>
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
    fontWeight:400,
  },
  footerButton: {
    padding: 10,
  },
});

export default DoctorScreen;