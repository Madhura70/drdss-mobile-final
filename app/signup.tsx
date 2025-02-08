import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { scale, moderateScale } from 'react-native-size-matters';
import MyButton from '@/components/MyButton';
import { Upload } from 'lucide-react-native';

const RegistrationHos = () => {
  const router = useRouter();

  const [hospitalName, setHospitalName] = useState('');
  const [doctorName, setDoctorName] = useState('');
  const [mobile, setMobile] = useState('');
  const [specialities, setSpecialities] = useState(['', '', '']);

  const handleSpecialityChange = (index, value) => {
    const newSpecialities = [...specialities];
    newSpecialities[index] = value;
    setSpecialities(newSpecialities);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Registration</Text>
      </View>
      <View style={styles.body}>
        <TextInput
          placeholder='Name of Hospital / Clinic*'
          style={styles.input}
          value={hospitalName}
          onChangeText={setHospitalName}
        />
        <TextInput
          placeholder='Name of Doctor*'
          style={styles.input}
          value={doctorName}
          onChangeText={setDoctorName}
        />
        <TextInput
          placeholder='Mobile No*'
          style={styles.input}
          value={mobile}
          onChangeText={setMobile}
          keyboardType='numeric'
        />

        {[1, 2, 3].map((item, index) => (
          <TextInput
            key={index}
            placeholder={`Your Speciality ${item}`}
            style={styles.input}
            value={specialities[index]}
            onChangeText={(value) => handleSpecialityChange(index, value)}
          />
        ))}

        <Text style={styles.uploadTitle}>Upload Your Qualifications / Certificates*</Text>
        <View style={styles.uploadContainer}>
          {[1, 2, 3, 4].map((item) => (
            <TouchableOpacity key={item} style={styles.uploadBox}>
              <Upload size={30} color='gray' />
              <Text style={styles.uploadText}>Click here or drag media here to upload</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <View style={styles.footer}>
        <MyButton title={'Register'} onPress={() => console.log('Registration Submitted')} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: moderateScale(20),
  },
  header: {
    alignItems: 'center',
    paddingVertical: moderateScale(15),
  },
  title: {
    fontSize: moderateScale(22),
    fontWeight: 'bold',
  },
  body: {
    gap: moderateScale(15),
  },
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    padding: moderateScale(10),
    borderRadius: moderateScale(8),
  },
  uploadTitle: {
    fontSize: moderateScale(16),
    fontWeight: 'bold',
    marginTop: moderateScale(10),
  },
  uploadContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: moderateScale(10),
  },
  uploadBox: {
    width: '48%',
    height: scale(100),
    borderWidth: 1,
    borderColor: 'gray',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: moderateScale(8),
    padding: moderateScale(5),
  },
  uploadText: {
    fontSize: moderateScale(12),
    textAlign: 'center',
    color: 'gray',
  },
  footer: {
    alignItems: 'center',
    marginTop: moderateScale(20),
  },
});

export default RegistrationHos;