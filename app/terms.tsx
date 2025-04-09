import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';


const TermsAndPrivacyScreen = () => {

      const router = useRouter();


    const onBack = () => {
        router.navigate("/")
      }


  return (
    <ScrollView contentContainerStyle={styles.container}>
    
     
      <View style={styles.section}>
        <Text style={styles.title}>Terms of Service</Text>
        <Text style={styles.text}>
          Welcome to Dr. Door Step Service. By using our app, you agree to the following:
        </Text>
        <Text style={styles.text}>
          - Use the app responsibly and for lawful purposes.
        </Text>
        <Text style={styles.text}>
          - We are not liable for damages resulting from app use.
        </Text>
        <Text style={styles.text}>
          - Content and trademarks are owned by Dr. Door Step Service and protected by law.
        </Text>
        <Text style={styles.text}>
          - These terms may change, and continued use implies acceptance.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.title}>Privacy Policy</Text>
        <Text style={styles.text}>
          We respect your privacy and collect only necessary data:
        </Text>
        <Text style={styles.text}>
          - Personal Information: For account creation and service improvement.
        </Text>
        <Text style={styles.text}>
          - Usage Data: To enhance app functionality.
        </Text>
        <Text style={styles.text}>
          Your data is secure with us. We do not sell your information and only share it with trusted partners to provide services. You have rights to access, correct, or delete your data.
        </Text>
        <Text style={styles.text}>
          For updates to this policy or questions, contact us at [support@example.com].
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 50,
  },
  time: {
    fontSize: 16,
    marginBottom: 30,
    textAlign: 'center',
    color: '#000',
  },
  section: {
    marginBottom: 30,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#000',
  },
  text: {
    fontSize: 16,
    marginBottom: 10,
    lineHeight: 22,
    color: '#333',
  },
});

export default TermsAndPrivacyScreen;