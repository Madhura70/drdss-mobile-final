import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Platform,
    ScrollView,
    Modal,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function HospitalHomeScreen() {
    const router = useRouter();

    const [date, setDate] = useState<Date | null>(null);
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [fromTime, setFromTime] = useState<Date | null>(null);
    const [toTime, setToTime] = useState<Date | null>(null);
    const [showTimePicker, setShowTimePicker] = useState<'from' | 'to' | null>(null);
    const [speciality, setSpeciality] = useState('');
    const [service, setService] = useState('');
    const [problem, setProblem] = useState('');
    const [showModal, setShowModal] = useState(false);

    const formatTime = (time: Date | null) =>
        time ? `${time.getHours().toString().padStart(2, '0')} : ${time.getMinutes().toString().padStart(2, '0')}` : ':';

    const formatDate = (date: Date | null) =>
        date ? `${date.getDate().toString().padStart(2, '0')} / ${date.getMonth() + 1} / ${date.getFullYear()}` : 'DD / MM / YYYY';

    const handleSubmit = () => {
        setShowModal(true);
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons name="arrow-back" size={24} />
                </TouchableOpacity>
                <Text style={styles.headerText}>Request</Text>
            </View>

            <ScrollView contentContainerStyle={styles.form}>
                {/* Date Picker */}
                <Text style={styles.label}>Date*</Text>
                <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.inputRow}>
                    <Text style={styles.inputText}>{formatDate(date)}</Text>
                    <Ionicons name="calendar-outline" size={20} />
                </TouchableOpacity>
                {showDatePicker && (
                    <DateTimePicker
                        value={date || new Date()}
                        mode="date"
                        display="default"
                        onChange={(e, selectedDate) => {
                            setShowDatePicker(false);
                            if (selectedDate) setDate(selectedDate);
                        }}
                    />
                )}

                {/* Time Picker */}
                <Text style={styles.label}>Time : From</Text>
                <TouchableOpacity onPress={() => setShowTimePicker('from')} style={styles.inputRow}>
                    <Text style={styles.inputText}>{formatTime(fromTime)}</Text>
                </TouchableOpacity>
                <Text style={styles.label}>To</Text>
                <TouchableOpacity onPress={() => setShowTimePicker('to')} style={styles.inputRow}>
                    <Text style={styles.inputText}>{formatTime(toTime)}</Text>
                </TouchableOpacity>
                {showTimePicker && (
                    <DateTimePicker
                        value={new Date()}
                        mode="time"
                        display="default"
                        onChange={(e, selectedTime) => {
                            if (selectedTime) {
                                showTimePicker === 'from' ? setFromTime(selectedTime) : setToTime(selectedTime);
                            }
                            setShowTimePicker(null);
                        }}
                    />
                )}

                {/* Dropdowns */}
                <Text style={styles.label}>Speciality</Text>
                <View style={styles.dropdown}>
                    <Picker selectedValue={speciality} onValueChange={(val) => setSpeciality(val)}>
                        <Picker.Item label="Choose Speciality" value="" />
                        <Picker.Item label="Cardiology" value="cardiology" />
                        <Picker.Item label="Pediatrics" value="pediatrics" />
                    </Picker>
                </View>

                <Text style={styles.label}>Service</Text>
                <View style={styles.dropdown}>
                    <Picker selectedValue={service} onValueChange={(val) => setService(val)}>
                        <Picker.Item label="Choose Service" value="" />
                        <Picker.Item label="Consultation" value="consultation" />
                        <Picker.Item label="Home Visit" value="home" />
                    </Picker>
                </View>

                {/* Problem TextArea */}
                <Text style={styles.label}>Patient’s Problem</Text>
                <TextInput
                    style={styles.textArea}
                    placeholder="Describe your problem here"
                    value={problem}
                    onChangeText={setProblem}
                    multiline
                />

                <Text style={styles.infoText}>
                    Charges for doctor doorstep service will be applicable and determined by the doctor.
                </Text>

                {/* Submit Button */}
                <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                    <Text style={styles.buttonText}>Submit Request</Text>
                </TouchableOpacity>
            </ScrollView>

            {/* Confirmation Modal */}
            <Modal transparent visible={showModal} animationType="fade">
                <View style={styles.modalBackground}>
                    <View style={styles.modalContainer}>
                        <View style={styles.thumbContainer}>
                            <Ionicons name="thumbs-up" size={64} color="#1E90FF" />
                        </View>
                        <Text style={styles.modalTitle}>Thank You !</Text>
                        <Text style={styles.modalSubtitle}>Your Appointment Successful</Text>
                        <Text style={styles.modalDescription}>
                            You booked an appointment with Dr. Pediatrician Purpiseon on February 21, at 02:00 PM
                        </Text>
                        <TouchableOpacity style={styles.doneButton} onPress={() => {
                            setShowModal(false);
                            setTimeout(() => {
                                router.replace("/patient_homescreen");
                            }, 300); // Wait 300ms after modal closes
                        }}>
                            <Text style={styles.doneButtonText}>Done</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            {/* Bottom Navigation */}
            <View style={styles.navBar}>
                <Ionicons name="home-outline" size={24} />
                <Ionicons name="calendar-outline" size={24} />
                <Ionicons name="person-outline" size={24} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff', paddingTop: Platform.OS === 'android' ? 40 : 0 },
    header: { flexDirection: 'row', alignItems: 'center', padding: 16 },
    headerText: { fontFamily: 'Montserrat-Bold', fontSize: 18, marginLeft: 10 },
    form: { padding: 16, paddingBottom: 120 },
    label: { fontFamily: 'Montserrat', marginTop: 12, marginBottom: 6 },
    inputRow: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 10,
        padding: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    inputText: { fontFamily: 'Montserrat' },
    dropdown: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 10,
        overflow: 'hidden',
    },
    textArea: {
        height: 100,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 10,
        padding: 12,
        textAlignVertical: 'top',
        fontFamily: 'Montserrat',
    },
    infoText: {
        fontSize: 12,
        color: '#777',
        fontFamily: 'Montserrat',
        marginTop: 8,
    },
    button: {
        backgroundColor: '#1E90FF',
        borderRadius: 10,
        paddingVertical: 14,
        marginTop: 20,
        alignItems: 'center',
    },
    buttonText: { color: '#fff', fontFamily: 'Montserrat-Bold', fontSize: 16 },
    navBar: {
        position: 'absolute',
        bottom: 0,
        height: 60,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderColor: '#ccc',
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    // Modal Styles
    modalBackground: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContainer: {
        width: '85%',
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 24,
        alignItems: 'center',
    },
    thumbContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#E6F0FF',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    modalTitle: {
        fontSize: 24,
        fontFamily: 'Montserrat-Bold',
        marginBottom: 10,
    },
    modalSubtitle: {
        fontSize: 14,
        fontFamily: 'Montserrat',
        color: '#555',
        marginBottom: 12,
    },
    modalDescription: {
        textAlign: 'center',
        fontSize: 13,
        color: '#555',
        fontFamily: 'Montserrat',
        marginBottom: 24,
    },
    doneButton: {
        backgroundColor: '#1E90FF',
        borderRadius: 10,
        paddingVertical: 12,
        paddingHorizontal: 24,
    },
    doneButtonText: {
        color: '#fff',
        fontFamily: 'Montserrat-Bold',
        fontSize: 16,
    },
});