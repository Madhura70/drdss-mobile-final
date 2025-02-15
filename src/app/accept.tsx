import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Checkbox } from 'react-native-paper';
import { useRouter } from "expo-router";


const accept=() =>{
  const [isChecked, setIsChecked] = useState(false);

  const router = useRouter();
  const onVerify = () => {
    router.navigate("/login")
  };

  const handleAccept = () => {
    if (isChecked) {
      Alert.alert('EULA Accepted', 'Thank you for accepting the EULA.');
      onVerify()
    } else {
      Alert.alert('EULA Not Accepted', 'You must accept the EULA to proceed.');
    }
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

      <TouchableOpacity style={styles.button} onPress={handleAccept}>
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