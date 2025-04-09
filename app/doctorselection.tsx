import React, { useState } from "react";
import { View, Text, ScrollView, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Card, Button, Checkbox } from "react-native-paper";
import { Picker } from "@react-native-picker/picker";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useRouter } from 'expo-router';

const doctors = [
  { name: "Dr. Balestra", location: "Hadapsar, Pune", specialty: "General Physician" },
  { name: "Dr. Mistry Brick", location: "Hadapsar, Pune", specialty: "General Physician" },
  { name: "Dr. Ether Wall", location: "Hadapsar, Pune", specialty: "General Physician" },
  { name: "Dr. Crownnover", location: "Hadapsar, Pune", specialty: "General Physician" },
];

const hospitals = [
  { name: "Sahyadri", location: "Hadapsar, Pune", doctors: 20 },
  { name: "Ruby", location: "Hadapsar, Pune", doctors: 30 },
  { name: "Noble", location: "Hadapsar, Pune", doctors: 80 },
  { name: "Sancheti", location: "Hadapsar, Pune", doctors: 40 },
];

const DoctorSelection: React.FC = () => {
  const navigation = useNavigation(); // Navigation Hook

  const router = useRouter();

  const onBack =()=>{
    router.navigate("/patient_homescreen")
  }

  const onNext =()=>{
    router.navigate("/doctor_request")
  }
  

  // State for Selected Doctors and Hospitals
  const [selectedDoctors, setSelectedDoctors] = useState<boolean[]>(new Array(doctors.length).fill(false));
  const [selectedHospitals, setSelectedHospitals] = useState<boolean[]>(new Array(hospitals.length).fill(false));

  // Toggle Checkbox Function
  const toggleDoctorSelection = (index: number) => {
    const newSelections = [...selectedDoctors];
    newSelections[index] = !newSelections[index];
    setSelectedDoctors(newSelections);
  };

  const toggleHospitalSelection = (index: number) => {
    const newSelections = [...selectedHospitals];
    newSelections[index] = !newSelections[index];
    setSelectedHospitals(newSelections);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Filter</Text>
      </View>

      {/* Picker for Service Selection */}
      <Picker style={styles.picker}>
        <Picker.Item label="Choose Service" value="" />
        <Picker.Item label="General Consultation" value="general" />
        <Picker.Item label="Specialist" value="specialist" />
      </Picker>

      {/* Doctors List */}
      <Text style={styles.sectionTitle}>Individual Doctors</Text>
      {doctors.map((doctor, index) => (
        <Card key={index} style={styles.card}>
          <View style={styles.cardContent}>
            <Image source={require("@/assets/images/dr.jpg")} style={styles.image} />
            <View style={styles.textContainer}>
              <Text style={styles.cardTitle}>{doctor.name}</Text>
              <Text style={styles.cardSubtitle}>{doctor.location}</Text>
              <Text style={styles.specialty}>{doctor.specialty}</Text>
            </View>
            <Checkbox status={selectedDoctors[index] ? "checked" : "unchecked"} onPress={() => toggleDoctorSelection(index)} />
          </View>
        </Card>
      ))}

      {/* Hospitals List */}
      <Text style={styles.sectionTitle}>Hospitals</Text>
      {hospitals.map((hospital, index) => (
        <Card key={index} style={styles.card}>
          <View style={styles.cardContent}>
            <Image source={require("@/assets/images/dr.jpg")} style={styles.image} />
            <View style={styles.textContainer}>
              <Text style={styles.cardTitle}>{hospital.name}</Text>
              <Text style={styles.cardSubtitle}>{hospital.location}</Text>
              <Text style={styles.specialty}>{hospital.doctors} doctors</Text>
            </View>
            <Checkbox status={selectedHospitals[index] ? "checked" : "unchecked"} onPress={() => toggleHospitalSelection(index)} />
          </View>
        </Card>
      ))}

      {/* Continue Button */}
      <Button mode="contained" style={styles.button} onPress={onNext}>Continue</Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white", padding: 16 },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  headerText: { fontSize: 18, fontWeight: "bold", marginLeft: 10 },
  picker: { backgroundColor: "#f0f0f0", borderRadius: 8, marginBottom: 16 },
  sectionTitle: { fontSize: 16, fontWeight: "bold", marginTop: 20 },

  // Card Styles
  card: { 
    padding: 10, 
    marginVertical: 6, 
    backgroundColor: "#e3f2fd", 
    borderRadius: 8 
  },

  // Ensuring left-right alignment
  cardContent: { 
    flexDirection: "row", 
    alignItems: "center", 
    justifyContent: "space-between" 
  },

  textContainer: { flex: 1, marginLeft: 10 }, // Allows text to take available space

  // Image is now a perfect square
  image: { 
    width: 50, 
    height: 50, 
    borderRadius: 8 // Slightly rounded, remove for a perfect square
  },

  cardTitle: { fontSize: 14, fontWeight: "bold" },
  cardSubtitle: { fontSize: 12, color: "gray" },
  specialty: { fontSize: 12, color: "#007BFF" },

  // Button Styling
  button: { 
    marginTop: 20, 
    backgroundColor: "#007BFF", 
    padding: 10, 
    borderRadius: 8 
  },
});

export default DoctorSelection;