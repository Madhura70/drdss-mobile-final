import React, { useState,useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Checkbox } from 'react-native-paper';
import { useRouter } from "expo-router";
import AsyncStorage from '@react-native-async-storage/async-storage';




const accept=() =>{
  const [isChecked, setIsChecked] = useState(false);

 
  const router = useRouter();

  const fetchRole = async () => {
    try {
      const role = await AsyncStorage.getItem("selectedRole");  
      console.log("Role retrieved:", role); // Debugging log
  
      if (role) {
        if (role === "Doctor") {
          router.replace("/doctor_homescreen");
        } else if (role === "Hospital") {
          router.replace("/hospital_homescreen");
        } else if (role === "Patient") {
          router.replace("/patient_homescreen");
        }
      }
    } catch (error) {
      console.error("Error retrieving role:", error);
    }
  };
  
  const handleAccept = () => {
    if (!isChecked) {
      Alert.alert("Agreement Required", "You must accept the EULA to proceed.");
      return;
    }
  
    fetchRole(); // only navigate after acceptance
  };
  

  



  return (
    <View style={styles.container}>
      <Text style={styles.title}>End User License Agreement (EULA)</Text>
      <ScrollView style={styles.eulaContainer}>
        <Text style={styles.eulaText}>
          Please read this End User License Agreement ("Agreement") carefully before using this application. By accepting, you agree to be bound by the terms and conditions of this Agreement. ... (Insert your EULA content here)
        </Text>
      </ScrollView>

      <View style={styles.checkboxContainer}>
        <Checkbox
          status={isChecked ? 'checked' : 'unchecked'}
          onPress={() => setIsChecked(!isChecked)}
        />
        <Text style={styles.checkboxLabel}>I have read and agree to the EULA.</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleAccept} >
        <Text style={styles.buttonText}>Accept</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  eulaContainer: {
    flex: 1,
    marginBottom: 20,
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  eulaText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#333',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  checkboxLabel: {
    fontSize: 16,
    marginLeft: 10,
  },
  button: {
    backgroundColor: '#18A0FB',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});    export default accept;

