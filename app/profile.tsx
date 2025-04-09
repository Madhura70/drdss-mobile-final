import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Alert,
} from "react-native";
import DateTimePickerModal from "react-native-modal-datetime-picker";
// import AntDesign from "react-native-vector-icons/AntDesign";
import { AntDesign } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import axios from "axios";
import apiClient from '@/constant/apiConfig';
import { useLocalSearchParams } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ActivityIndicator } from "react-native";

const ProfilePage: React.FC = () => {
    const router = useRouter();

    const onBack =()=>{
        router.navigate("/profilescreen")
      }

    // State variables
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [dob, setDob] = useState("");
    const [address, setAddress] = useState("");
    const [city, setCity] = useState("");
    const [state, setState] = useState("");
    const [pinCode, setPincode] = useState("");
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [isDatePickerVisible, setDatePickerVisible] = useState(false);

    // Show & Hide Date Picker
    const showDatePicker = () => setDatePickerVisible(true);
    const hideDatePicker = () => setDatePickerVisible(false);

    // Handle Date Selection
    const handleConfirm = (date: Date) => {
        const formattedDate = date.toLocaleDateString("en-GB");
        setDob(formattedDate);
        hideDatePicker();
    };

    const [refresh, setRefresh] = useState(false);






    const fetchProfileData = async () => {
        try {
            setLoading(true);

            // Get the current user's email
            const email = await AsyncStorage.getItem("userEmail");
            console.log("Retrieved email:", email);

            if (!email) {
                console.warn("No email found in AsyncStorage");
                return;
            }

            console.log("Fetching profile from API...");
            const response = await apiClient.post("/v1/user/profile/getProfile", { email });

            if (response.status === 200 && response.data.data) {
                const profile = response.data.data;

                // Store the fetched profile data in AsyncStorage
                await AsyncStorage.setItem("profileData", JSON.stringify(profile));
                console.log("Profile updated from API:", profile);

                // Update state with API data
                setFullName(profile.fullName);
                setEmail(profile.email);
                setPhoneNumber(profile.phoneNumber);
                setDob(profile.dob);
                setAddress(profile.address);
                setCity(profile.city);
                setState(profile.state);
                setPincode(profile.pinCode);

                await AsyncStorage.setItem("profileIncomplete", "false");
                //HELLOOOOOO

            } else {
                await AsyncStorage.setItem("profileIncomplete", "true");
                console.warn("No profile data found, checking AsyncStorage...");

                // If API fails, check stored profile
                const storedProfile = await AsyncStorage.getItem("profileData");
                if (storedProfile) {
                    const profile = JSON.parse(storedProfile);
                    console.log("Using stored profile:", profile);

                    const isValid = (value: string | undefined | null) =>
                        !!value && value !== "null" && value !== "undefined";

                    const isComplete =
                        isValid(profile.fullName) &&
                        isValid(profile.phoneNumber) &&
                        isValid(profile.dob) &&
                        isValid(profile.city) &&
                        isValid(profile.state) &&
                        isValid(profile.pinCode);

                    // 🔥 Ensure profileIncomplete is updated based on fallback too!
                    await AsyncStorage.setItem("profileIncomplete", isComplete ? "false" : "true");

                    setFullName(profile.fullName);
                    setEmail(profile.email);
                    setPhoneNumber(profile.phoneNumber || "");
                    setDob(profile.dob || "");
                    setAddress(profile.address || "");
                    setCity(profile.city || "");
                    setState(profile.state || "");
                    setPincode(profile.pinCode || "");
            } else {
                console.warn("No profile data available.");
            }
        }
        } catch (error) {
        console.error("Error fetching profile:", error);
        Alert.alert("Error", "Failed to load profile.");
    } finally {
        setLoading(false);
    }
}; 



// Call the function inside useEffect
useEffect(() => {
    fetchProfileData();
}, [refresh]);


const handleEditSave = async () => {
    if (isEditing) {
        if (!phoneNumber || !dob || !city || !state || !pinCode) {
            Alert.alert("Error", "Please fill all the required fields.");
            return;
        }
        try {
            const response = await apiClient.patch("/v1/user/profile/update", {
                fullName,
                email,
                phoneNumber,
                dob,
                address,
                city,
                state,
                pinCode,
            });

            if (response.status === 200) {
                Alert.alert("Success", "Profile updated successfully.");

                // Store updated data in AsyncStorage
                const updatedProfile = {
                    fullName,
                    email,
                    phoneNumber,
                    dob,
                    address,
                    city,
                    state,
                    pinCode
                };
                await AsyncStorage.setItem("profileData", JSON.stringify(updatedProfile));
                await AsyncStorage.setItem("profileIncomplete", "false"); // Mark as complete

                setRefresh(!refresh);
                fetchProfileData(); // Fetch updated profile data
                console.log(fullName);
                router.push("/patient_homescreen"); // Redirect to home
            }
        } catch (error) {
            console.error("Error updating profile:", error);
            await AsyncStorage.setItem("profileIncomplete", "true"); // Mark as incomplete
            Alert.alert("Error", "Failed to update profile.");
        }
    }
    setIsEditing(!isEditing);
};




// Show loading indicator while fetching data
if (loading) {
    return <ActivityIndicator size="large" color="#0000ff" />;
}


return (

    <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.headerContainer}>
            <TouchableOpacity style={styles.backButton} onPress={onBack}>
                <AntDesign name="arrowleft" size={24} color="#000000" />
            </TouchableOpacity>
        </View>
        <View style={styles.header}>
            <View style={styles.avatar}>
                <Text style={styles.avatarText}>{fullName?.[0]?.toUpperCase()}</Text>
            </View>
            <Text style={styles.uid}>Uid-1234</Text>
        </View>
        <View style={styles.inputContainer}>
            <Text style={styles.input}>Full Name: {fullName}</Text>
            <Text style={styles.input}>Email: {email}</Text>
        </View>
        <View style={styles.inputContainer}>
            {isEditing ? (
                <TextInput style={styles.input} value={phoneNumber} onChangeText={setPhoneNumber} placeholder="Mobile No" keyboardType="phone-pad" />
            ) : (
                <Text style={styles.input}>Phone Number: {phoneNumber}</Text>
            )}
        </View>
        <View style={styles.inputContainer}>
            <TouchableOpacity onPress={isEditing ? () => setDatePickerVisible(true) : undefined} activeOpacity={0.7}>
                <View style={styles.input}>
                    <Text style={[styles.textValue, dob ? styles.textActive : {}]}>
                        {dob || "DD / MM / YYYY"}
                    </Text>
                </View>
            </TouchableOpacity>
            <DateTimePickerModal
                isVisible={isDatePickerVisible}
                mode="date"
                onConfirm={(date) => {
                    setDob(date.toISOString().split("T")[0]);
                    setDatePickerVisible(false);
                }}
                onCancel={() => setDatePickerVisible(false)}
            />
        </View>
        <View style={styles.inputContainer}>
            {isEditing ? (
                <TextInput style={styles.input} value={address} onChangeText={setAddress} placeholder="Address" />
            ) : (
                <Text style={styles.input}>Address: {address || "N/A"}</Text>
            )}
            {isEditing ? (
                <TextInput style={styles.input} value={city} onChangeText={setCity} placeholder="City/Village" />
            ) : (
                <Text style={styles.input}>City: {city || "N/A"}</Text>
            )}
            {isEditing ? (
                <TextInput style={styles.input} value={state} onChangeText={setState} placeholder="State" />
            ) : (
                <Text style={styles.input}>State: {state || "N/A"}</Text>
            )}
            {isEditing ? (
                <TextInput style={styles.input} value={pinCode} onChangeText={setPincode} placeholder="Pincode" keyboardType="numeric" />
            ) : (
                <Text style={styles.input}>Pin Code: {pinCode || "N/A"}</Text>
            )}
        </View>
        <TouchableOpacity style={styles.button} onPress={handleEditSave}>
            <Text style={styles.buttonText}>{isEditing ? "Save" : "Edit"}</Text>
        </TouchableOpacity>
    </ScrollView>
);
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        alignItems: "center",
        backgroundColor: "#f8f9fa",
        paddingVertical: 20,
        paddingHorizontal: 20,
    },
    infoContainer: {
        width: "100%",
        backgroundColor: "#fff",
        paddingVertical: 12,
        paddingHorizontal: 15,
        borderRadius: 8,
        borderColor: "#ccc",
        borderWidth: 1,
        fontSize: 14,
        marginVertical: 10,
    },
    infoText: {
        fontSize: 14,
        color: "#000", // You can adjust the text color if needed
    },
    headerContainer: {
        width: "100%",
        marginBottom: 15,
        flexDirection: "row",
        alignItems: "center",
    },
    backButton: {
        padding: 8,
    },
    header: {
        alignItems: "center",
        marginBottom: 20,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: "#d3d3d3",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 10,
    },
    avatarText: {
        fontSize: 30,
        fontWeight: "bold",
        color: "#ffffff",
    },
    uid: {
        fontSize: 14,
        color: "#555",
    },
    inputContainer: {
        width: "100%",
    },
    input: {
        width: "100%",
        backgroundColor: "#fff",
        paddingVertical: 12,
        paddingHorizontal: 15,
        borderRadius: 8,
        borderColor: "#ccc",
        borderWidth: 1,
        fontSize: 14,
        marginVertical: 10,
    },
    editable: {
        backgroundColor: "#fff",
    },
    nonEditable: {
        backgroundColor: "#e0e0e0",
    },
    textValue: {
        color: "#aaa",
        fontSize: 14,
    },
    textActive: {
        color: "#000",
    },
    button: {
        width: "100%",
        backgroundColor: "#007bff",
        paddingVertical: 15,
        alignItems: "center",
        borderRadius: 8,
        marginTop: 20,
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
});

export default ProfilePage; 