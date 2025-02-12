
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Montserrat_100Thin, Montserrat_200ExtraLight, Montserrat_300Light, Montserrat_500Medium, Montserrat_600SemiBold } from "@expo-google-fonts/montserrat";
import { MaterialCommunityIcons } from '@expo/vector-icons';
const { width, height } = Dimensions.get('window');

// Dynamically adjust icon size based on screen width
const iconSize = width * 0.12; // 12% of screen width
const buttonSize = width * 0.4; // 40% of screen width

const HomeScreen: React.FC = () => {
  return (
    <View style={styles.container}>

      <Text style={styles.welcomeText}>Welcome User</Text>


      <Image source={require('@/assets/images/docimg2.png')} style={styles.image} />


      {/* Responsive Grid Layout for Buttons */}
      <View style={styles.gridContainer}>
        <View style={styles.row}>
          <TouchableOpacity style={styles.button}>
            <View style={styles.iconWrapper}>
            <MaterialCommunityIcons name="stethoscope" size={iconSize} color="#18A0FB" />
            </View>
            <Text style={styles.buttonText}>Doctor Doorstep Service</Text>
            {/* hello  */}

          </TouchableOpacity>

          <TouchableOpacity style={styles.button}>
            <View style={styles.iconWrapper}>
              <Ionicons name="document-text" size={iconSize} color="#18A0FB"  />
            </View>
            <Text style={styles.buttonText}>Prescription</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity style={styles.button}>
            <View style={styles.iconWrapper}>
              <Ionicons name="calendar-outline" size={iconSize} color="#18A0FB" s/>
            </View>
            <Text style={styles.buttonText}>Clinic Visit Appointment</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Responsive Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="home-outline" size={iconSize * 0.6} color="#000"  />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="calendar-outline" size={iconSize * 0.6} color="#000"  />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="person-outline" size={iconSize * 0.6} color="#000"  />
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
    paddingLeft:height*0.02,
    marginBottom: height * 0.01,
    marginTop:height*0.02,
    alignItems: "flex-start",
    textAlign: "left", // Adjust spacing dynamically
  },

  image: {
    width: width * 0.90,
    height: height * 0.30, // Adjust height dynamically
    borderRadius: 10,
    marginBottom: height * 0.01,
    marginTop:height*0.02,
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
  color:"#677294",
  },
  iconWrapper: {
    color:"#18A0FB",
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
    color:"#18A0FB",
    alignItems: 'center',
    justifyContent: 'center',
    padding: width * 0.02, // Adjust padding dynamically
  },
});
export default HomeScreen;

