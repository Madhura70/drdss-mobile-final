import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert, Modal } from "react-native";
import * as DocumentPicker from "expo-document-picker";
import { Picker } from "@react-native-picker/picker";
import { AntDesign } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native'; // Import useNavigation
import { Image } from "react-native";

const Registration = () => {
  const navigation = useNavigation(); // Initialize navigation
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    hospital: "",
    doctor: "",
    mobile: "",
    speciality1: "",
    speciality2: "",
    speciality3: "",
  });
  const [files, setFiles] = useState([]);

  const handleChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = async (index) => {
    try {
      const result = await DocumentPicker.getDocumentAsync({ type: "/" });
      if (result.canceled !== true) {
        const newFiles = [...files];
        newFiles[index] = result.assets[0];
        setFiles(newFiles);
      }
    } catch (error) {
      console.error("Error picking file:", error);
    }
  };

  const handleSubmit = () => {
    if (formData.hospital && formData.doctor && formData.mobile && formData.speciality1 && files.length > 0) {
      setIsSubmitted(true);
    } else {
      Alert.alert("Error", "Please fill in all required fields.");
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <AntDesign name="arrowleft" size={24} color="black" />
        </TouchableOpacity>

        <Text style={styles.heading}>Registration</Text>

        <Text style={styles.label}>Name of Hospital / Clinic*</Text>
        <TextInput
          style={styles.input}
          value={formData.hospital}
          onChangeText={(text) => handleChange("hospital", text)}
        />

        <Text style={styles.label}>Name of Doctor*</Text>
        <TextInput
          style={styles.input}
          value={formData.doctor}
          onChangeText={(text) => handleChange("doctor", text)}
        />

        <Text style={styles.label}>Mobile No*</Text>
        <TextInput
          style={styles.input}
          value={formData.mobile}
          onChangeText={(text) => handleChange("mobile", text)}
          keyboardType="phone-pad"
        />

        <Text style={styles.label}>Your Speciality 1*</Text>
        <View style={styles.picker}>
          <Picker
            selectedValue={formData.speciality1}
            onValueChange={(itemValue) => handleChange("speciality1", itemValue)}
            style={styles.select}
          >
            <Picker.Item label="Choose Speciality" value="" />
            <Picker.Item label="General Physician" value="General Physician" />
            <Picker.Item label="Dentist" value="Dentist" />
            <Picker.Item label="Baby care" value="Baby care" />
          </Picker>
        </View>

        <Text style={styles.label}>Your Speciality 2</Text>
        <View style={styles.picker}>
          <Picker
            selectedValue={formData.speciality2}
            onValueChange={(itemValue) => handleChange("speciality2", itemValue)}
            style={styles.select}
          >
            <Picker.Item label="Choose Speciality" value="" />
            <Picker.Item label="General Physician" value="General Physician" />
            <Picker.Item label="Dentist" value="Dentist" />
            <Picker.Item label="Baby care" value="Baby care" />
          </Picker>
        </View>

        <Text style={styles.label}>Your Speciality 3</Text>
        <View style={styles.picker}>
          <Picker
            selectedValue={formData.speciality3}
            onValueChange={(itemValue) => handleChange("speciality3", itemValue)}
            style={styles.select}
          >
            <Picker.Item label="Choose Speciality" value="" />
            <Picker.Item label="General Physician" value="General Physician" />
            <Picker.Item label="Dentist" value="Dentist" />
            <Picker.Item label="Baby care" value="Baby care" />
          </Picker>
        </View>

        <Text style={styles.label}>Upload Your Qualifications / Certificates*</Text>
        <View style={styles.uploadContainer}>
          {[0, 1, 2, 3].map((index) => (
            <TouchableOpacity key={index} style={styles.uploadBox} onPress={() => handleFileChange(index)}>
              <Image source={require("../assets/images/Vector.png")} style={styles.uploadIcon} />
              <Text style={styles.uploadText}>
                {files[index] ? files[index].name : "Click here or drag media here to upload"}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Register</Text>
        </TouchableOpacity>

        <Modal visible={isSubmitted} transparent={true} animationType="slide">
          <View style={styles.popup}>
            <View style={styles.popupContent}>
              <Text style={styles.popupTitle}>Registration Successful</Text>
              <Text style={styles.popupText}>Thank you for registering!</Text>
              <Text style={styles.popupText}>
                Verification takes up to 12 hours; access to services will be granted after approval.
              </Text>
              <TouchableOpacity style={styles.closeButton} onPress={() => setIsSubmitted(false)}>
                <Text style={styles.closeButtonText}>Done</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </ScrollView>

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
    backgroundColor: '#F9F9F9',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 15,
    padding: 10,
    marginBottom: 15,
    backgroundColor: 'white',
    width: '100%',
  },
  label: {
    fontSize: 14,
    marginBottom: 5,
    fontWeight: "bold",
    color: '#000000',
  },
  picker: {
    borderWidth: 1,
    borderColor: "#01828B",
    borderRadius: 15,
    marginBottom: 10,
    width: "60%",
    height: 40,
    overflow: 'hidden', 
    justifyContent: "center",
  },
  select: {
    padding: 10,
  },
  uploadContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  uploadBox: {
    borderStyle: 'dashed',
    width: "48%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 15,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  uploadText: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
  },
  uploadIcon: {
    width: 28,
    height: 28,
    marginBottom: 5,
    resizeMode: "contain",
  },
  button: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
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
    backgroundColor: "#007bff",
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
  },
  closeButtonText: {
    color: "#fff",
  },
  backButton: {
    position: 'absolute',
    top: 20,
    left: 20,
    zIndex: 1,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 10,
    backgroundColor: "#F9F9F9",
  },
  footerButton: {
    padding: 10,
  },
});

export default Registration;
