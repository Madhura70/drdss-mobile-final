import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
    ScrollView,
    Switch
} from "react-native";
import { Picker } from '@react-native-picker/picker';
import { useRouter } from "expo-router";
import AntDesign from "react-native-vector-icons/AntDesign";

const InformationScreen = () => {
    const router = useRouter();
    const [form, setForm] = useState({
        name: "ABC",
        email: "ABC@123.com",
        mobile: "1234567890",
        specialty1: "General Physician",
        specialty2: "",
        specialty3: "",
        position: "Doctor",
        prescriptionReviewer: false
    });

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()}>
                        <AntDesign name="arrowleft" size={24} color="#000" />
                    </TouchableOpacity>
                    <Text style={styles.title}>Information</Text>
                </View>

                {/* Form Fields */}
                <View style={styles.formContainer}>
                    <Text style={styles.label}>Name*</Text>
                    <TextInput style={styles.input} value={form.name} />

                    <Text style={styles.label}>Email ID*</Text>
                    <TextInput style={styles.input} value={form.email} keyboardType="email-address" />

                    <Text style={styles.label}>Mobile No*</Text>
                    <TextInput style={styles.input} value={form.mobile} keyboardType="numeric" />

                    <Text style={styles.label}>Speciality 1*</Text>
                    <View style={styles.pickerContainer}>
                        <Picker
                            selectedValue={form.specialty1}
                            onValueChange={(value) => setForm({ ...form, specialty1: value })}
                        >
                            <Picker.Item label="General Physician" value="General Physician" />
                            <Picker.Item label="Cardiology" value="Cardiology" />
                            <Picker.Item label="Neurology" value="Neurology" />
                        </Picker>
                    </View>

                    <Text style={styles.label}>Speciality 2</Text>
                    <View style={styles.pickerContainer}>
                        <Picker
                            selectedValue={form.specialty2}
                            onValueChange={(value) => setForm({ ...form, specialty2: value })}
                        >
                            <Picker.Item label="Select Specialty" value="" />
                            <Picker.Item label="Dermatology" value="Dermatology" />
                            <Picker.Item label="Radiology" value="Radiology" />
                        </Picker>
                    </View>

                    <Text style={styles.label}>Speciality 3</Text>
                    <View style={styles.pickerContainer}>
                        <Picker
                            selectedValue={form.specialty3}
                            onValueChange={(value) => setForm({ ...form, specialty3: value })}
                        >
                            <Picker.Item label="Select Specialty" value="" />
                            <Picker.Item label="Orthopedics" value="Orthopedics" />
                            <Picker.Item label="Pediatrics" value="Pediatrics" />
                        </Picker>
                    </View>

                    <Text style={styles.label}>Position*</Text>
                    <TextInput style={styles.input} value={form.position} editable={false} />

                    {/* Prescription Reviewer Checkbox */}
                    <View style={styles.checkboxContainer}>
                        <Text style={styles.label}>Prescription Reviewer</Text>
                        <Switch
                            value={form.prescriptionReviewer}
                            onValueChange={(value) => setForm({ ...form, prescriptionReviewer: value })}
                            thumbColor={form.prescriptionReviewer ? "#6D28D9" : "#ccc"}
                            trackColor={{ false: "#ccc", true: "#EDE9FE" }}
                        />
                    </View>

                    {/* Save and Close Button */}
                    <TouchableOpacity style={styles.saveButton} >
                        <Text style={styles.saveButtonText}>Save and Close</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F8F9FB",
        paddingHorizontal: 20,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 15,
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        marginLeft: 10,
        color: "#000",
    },
    formContainer: {
        backgroundColor: "#FFF",
        padding: 20,
        borderRadius: 10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        marginTop: 10,
        color: "#000",
    },
    input: {
        backgroundColor: "#F3F4F6",
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 12,
        fontSize: 14,
        color: "#000",
        marginTop: 5,
    },
    pickerContainer: {
        backgroundColor: "#F3F4F6",
        borderRadius: 8,
        marginTop: 5,
    },
    checkboxContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 10,
    },
    saveButton: {
        backgroundColor: "#007AFF",
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 20,
    },
    saveButtonText: {
        color: "#FFF",
        fontWeight: "bold",
        fontSize: 16,
    },
});

export default InformationScreen;