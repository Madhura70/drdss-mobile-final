import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList,
    StyleSheet,
    SafeAreaView,
    Modal,
    ScrollView,
} from "react-native";
import { Picker } from '@react-native-picker/picker';
import { useNavigation } from '@react-navigation/native';
import { useRouter } from "expo-router";
import AntDesign from "react-native-vector-icons/AntDesign";
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Navigation } from "lucide-react-native";

const staffData = [
    { id: "1", name: "ABC", position: "Doctor" },
    { id: "2", name: "ABC", position: "Nurse" },
    { id: "3", name: "ABC", position: "Practitioner" },
    { id: "4", name: "ABC", position: "Receptionist" }
];

const RecordsScreen = () => {
    const router = useRouter();

    const onView=()=>{
        router.navigate("/hospital_doctorinfo")
      }




    const [searchQuery, setSearchQuery] = useState("");
    const [modalVisible, setModalVisible] = useState(false);
    const [newDoctor, setNewDoctor] = useState({
        doctorID: "",
        position: "",
        name: "",
        mobile: "",
        specialty1: "",
        specialty2: "",
        specialty3: "",
    });

    const filteredData = staffData.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.position.toLowerCase().includes(searchQuery.toLowerCase())
    );
    const navigation = useNavigation();


    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <AntDesign name="arrowleft" size={24} color="#000" />
                </TouchableOpacity>
                <Text style={styles.title}>Records</Text>
            </View>

            {/* Search Bar */}
            <View style={styles.searchContainer}>
                <AntDesign name="search1" size={20} color="#aaa" style={styles.searchIcon} />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search"
                    placeholderTextColor="#aaa"
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
            </View>

            {/* Add New Button */}
            <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
                <Text style={styles.addButtonText}>ADD NEW</Text>
            </TouchableOpacity>

            {/* Table Header */}
            <View style={styles.tableHeader}>
                <Text style={[styles.tableText, styles.headerText]}>SR.NO.</Text>
                <Text style={[styles.tableText, styles.headerText]}>Name</Text>
                <Text style={[styles.tableText, styles.headerText]}>Position</Text>
                <Text style={styles.headerText}>Action</Text>
            </View>

            {/* Staff List */}
            <FlatList
                data={filteredData}
                keyExtractor={(item) => item.id}
                renderItem={({ item, index }) => (
                    <View style={styles.tableRow}>
                        <Text style={styles.tableText}>{index + 1}</Text>
                        <Text style={styles.tableText}>{item.name}</Text>
                        <Text style={styles.tableText}>{item.position}</Text>
                        <TouchableOpacity style={styles.viewButton} onPress={onView}>

                            <Text style={styles.viewButton}>View</Text>
                        </TouchableOpacity>
                    </View>
                )}
            />

            {/* Add New Doctor Modal with Blurred Background */}
            <Modal visible={modalVisible} animationType="fade" transparent>
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.closeButton}>
                            <AntDesign name="close" size={24} color="#000" />
                        </TouchableOpacity>

                        <TextInput style={styles.input} placeholder="Doctor Doorstep ID" />
                        <TextInput style={styles.input} placeholder="Position" />
                        <TextInput style={styles.input} placeholder="Name" />
                        <TextInput style={styles.input} placeholder="Mobile No" keyboardType="numeric" />

                        <Picker selectedValue={newDoctor.specialty1} onValueChange={(value) => setNewDoctor({ ...newDoctor, specialty1: value })}>
                            <Picker.Item label="Choose Specialty" value="" />
                            <Picker.Item label="Cardiology" value="Cardiology" />
                            <Picker.Item label="Dermatology" value="Dermatology" />
                        </Picker>
                        <Picker selectedValue={newDoctor.specialty2} onValueChange={(value) => setNewDoctor({ ...newDoctor, specialty2: value })}>
                            <Picker.Item label="Choose Specialty" value="" />
                            <Picker.Item label="Neurology" value="Neurology" />
                            <Picker.Item label="Pediatrics" value="Pediatrics" />
                        </Picker>
                        <Picker selectedValue={newDoctor.specialty3} onValueChange={(value) => setNewDoctor({ ...newDoctor, specialty3: value })}>
                            <Picker.Item label="Choose Specialty" value="" />
                            <Picker.Item label="Radiology" value="Radiology" />
                        </Picker>

                        <TouchableOpacity style={styles.addButton}>
                            <Text style={styles.addButtonText}>ADD</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            {/* Save and Close Button */}
            <TouchableOpacity style={styles.saveButton}>
                <Text style={styles.saveButtonText}>Save and Close</Text>
            </TouchableOpacity>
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
    searchContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFF",
        borderRadius: 10,
        paddingHorizontal: 15,
        marginBottom: 10,
    },
    searchIcon: {
        marginRight: 10,
    },
    searchInput: {
        flex: 1,
        paddingVertical: 10,
        color: "#000",
    },
    addButton: {
        backgroundColor: "#007AFF",
        paddingVertical: 10,
        borderRadius: 8,
        alignItems: "center",
        marginVertical: 10,
    },
    addButtonText: {
        color: "#FFF",
        fontWeight: "bold",
    },
    tableHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: 10,
        backgroundColor: "#EEE",
        borderRadius: 5,
        paddingHorizontal: 10,
    },
    tableText: {
        flex: 1,
        textAlign: "center",
        color: "#000",
    },
    tableRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: "#CCC",
    },
    viewButton: {
        backgroundColor: "#007AFF",
        padding: 5,
        borderRadius: 5,
    },
    viewButtonText: {
        color: "#FFF",
    },
    saveButton: {
        backgroundColor: "#007AFF",
        paddingVertical: 10,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 10,
    },
    saveButtonText: {
        color: "#FFF",
        fontWeight: "bold",
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",  // Blurred effect
        justifyContent: "center",
        alignItems: "center",
    },
    modalContent: {
        width: "90%",
        backgroundColor: "#FFF",
        padding: 20,
        borderRadius: 10,
        elevation: 5,
    },
    closeButton: {
        alignSelf: "flex-end",
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 5,
        padding: 10,
        marginVertical: 5,
    },
});

export default RecordsScreen;