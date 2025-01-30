import { Montserrat_300Light } from '@expo-google-fonts/montserrat';
import {  View, Text, TouchableOpacity, StyleSheet } from 'react-native'


const MyButton = ({title,onPress}) => {
  return (
    
      <TouchableOpacity 
      activeOpacity={0.6}
      style={styles.button}
      onPress={onPress}>
        <Text style={styles.text}>{title}</Text>
      </TouchableOpacity>
    
  )
}


export default MyButton;

const styles = StyleSheet.create({
    button:{backgroundColor:"#18A0FB" , 
        marginHorizontal:"auto",
        paddingVertical:15,
        borderRadius:10,
        alignItems:"center",
        paddingHorizontal:45,
        fontFamily:'Montserrat_300Light'
    },
    text:{fontSize:16,
        color:"white",
        fontWeight:"bold"
    },
})