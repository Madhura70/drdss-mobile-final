
import { View, Image, Text, StyleSheet, Dimensions } from "react-native";
import MyButton from "@/components/MyButton";
import { useRouter } from "expo-router";

import {
  scale,
  verticalScale,
  moderateScale,
  moderateVerticalScale,
} from "react-native-size-matters";
import { SafeAreaView } from "react-native-safe-area-context";

const { width, height } = Dimensions.get("window");

const Index = () => {
  const router = useRouter();
  const onHospital = () => {
    router.navigate("/hos_login");
  };
  const onIndividual = () => {
    router.navigate("/login");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header_logo}>
        <Image
          source={require("@/assets/images/logo.jpg")}
          style={styles.logo_style}
          resizeMode="contain"
        />
      </View>
      <View style={styles.body}>
        <Text style={styles.header_text}>Dr Door Step Service</Text>
        <Text style={styles.body_text}>Your Health is Our Priority with</Text>
        <View style={styles.body_center_text}>
          <Text style={styles.body_text}>Home Doctor Services</Text>

import { View, Image, Text, StyleSheet } from "react-native";
import MyButton from "@/components/MyButton";
import { useRouter } from "expo-router";
import { Montserrat_100Thin, Montserrat_200ExtraLight, Montserrat_300Light, Montserrat_500Medium, Montserrat_600SemiBold } from "@expo-google-fonts/montserrat";
import { scale, verticalScale, moderateScale, moderateVerticalScale } from 'react-native-size-matters';
import { SafeAreaView } from "react-native-safe-area-context";

const Index = () => {
  const router = useRouter();
  const onContinue = () => {
    router.navigate("/login")
  };



  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header_logo}>
        <Image source={require("@/assets/images/logo.jpg")} style={styles.logo_style} resizeMode='contain' />
      </View>
      <View style={styles.body}>
        <Text style={styles.header_text}>Dr Door Step Service</Text>
        <Text style={styles.body_text}>Your Health is Our Priority with </Text>
        <View style={styles.body_center_text}>
          <Text style={styles.body_text}>Home Doctor Services </Text>
        </View>
      </View>
      <View style={styles.footer}>
        <Text style={styles.footer_text}>You are a</Text>

        <MyButton title={"Doctor"} onPress={onHospital} />
        <Text style={styles.footer_text}>OR</Text>
        <MyButton title={"Patient"} onPress={onIndividual} />
      </View>
    </SafeAreaView>
  );
};
        <MyButton title={"Doctor"} onPress={onContinue} />
        <Text style={styles.footer_text}>OR</Text>
        <MyButton title={"Patient"} onPress={onContinue} />
      </View>
    </SafeAreaView>
  )
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    paddingHorizontal: moderateScale(10),
  },
  header_logo: {
    alignItems: "center",
    marginTop: moderateVerticalScale(60),
  },
  logo_style: {
    width: width * 0.5, // Responsive width
    height: height * 0.25, // Responsive height
    backgroundColor: "white"
  },
  header_logo: {
    alignItems: "center",
    marginTop: moderateScale(60)
  },

  logo_style: {
    width: scale(200),
    height: verticalScale(250),

  },
  body: {
    alignItems: "center",
    paddingVertical: moderateScale(5),

    marginHorizontal: moderateScale(23),
  },
  header_text: {
    fontSize: moderateScale(25),
    color: "black",
    textAlign: "center", // Ensure text centers on all devices
    marginHorizontal: moderateScale(23)
  },
  header_text: {
    fontSize: moderateScale(25),
    color: "black"
  },
  body_text: {
    fontSize: moderateScale(15),
    color: "#ADADAD",

    textAlign: "center", // Keep text centered
  },
  body_center_text: {
    alignContent: "center",
    paddingHorizontal: moderateScale(20),

  },
  body_center_text: {
    alignContent: "center",
    paddingHorizontal: moderateScale(20)

  },
  footer: {
    alignItems: "center",
    justifyContent: "flex-end",

    paddingTop: moderateVerticalScale(40),
    paddingTop:moderateScale(40)

  },
  footer_text: {
    fontSize: moderateScale(20),
    color: "black",
    padding: moderateScale(10),
  },
});

    padding: moderateScale(10)
  }

})


export default Index;
