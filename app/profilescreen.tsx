// import React from 'react';
// import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';
// import { useNavigation } from '@react-navigation/native';
// import { useRouter } from 'expo-router';
// import { Pressable } from 'react-native';

// const ProfileScreen = () => {
//   const navigation = useNavigation();
//   const router = useRouter();

//   return (
//     <View style={styles.container}>
//       <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
//         <Ionicons name="arrow-back" size={24} color="black" />
//       </TouchableOpacity>

//       <Text style={styles.header}>My Profile</Text>

//       <View style={styles.profileSection}>
//         <View style={styles.avatarContainer}>
//           <Text style={styles.avatarText}>S</Text>
//           <TouchableOpacity style={styles.editIcon}>
//             <Ionicons name="create" size={16} color="white" />
//           </TouchableOpacity>
//         </View>
//         <Text style={styles.userId}>Uid-1234</Text>
//       </View>

//       <View style={styles.menuContainer}>
//       <Pressable>
//       <MenuItem icon="person" label="Profile" onPress={() => router.push('/profile')} />

//       </Pressable>

//       <Pressable>
//         <MenuItem icon="card" label="Subscription" />
//       </Pressable>

//       <Pressable  >
//         <MenuItem icon="lock-closed" label="Privacy Policy" onPress={() => router.push('/terms')} />
//       </Pressable>

//       <Pressable>
//         <MenuItem icon="help-circle" label="Help" />
//       </Pressable>

//       <Pressable>
//         <MenuItem icon="log-out" label="Logout" />
//       </Pressable>
//       </View>
//     </View>
//   );
// };

// const MenuItem = ({ icon, label, onPress }: { icon: any; label: string; onPress?: () => void }) => (
//     <TouchableOpacity style={styles.menuItem} onPress={onPress}>
//       <Ionicons name={icon} size={24} color="#4A90E2" />
//       <Text style={styles.menuText}>{label}</Text>
//       <Ionicons name="chevron-forward" size={20} color="gray" />
//     </TouchableOpacity>
//   );


// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: 'white', paddingHorizontal: 20 },
//   backButton: { position: 'absolute', top: 50, left: 20 },
//   header: { fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginTop: 50 },
//   profileSection: { alignItems: 'center', marginTop: 20 },
//   avatarContainer: {
//     width: 80, height: 80, borderRadius: 40, backgroundColor: '#DCE7FA',
//     alignItems: 'center', justifyContent: 'center', position: 'relative'
//   },
//   avatarText: { fontSize: 30, fontWeight: 'bold', color: 'black' },
//   editIcon: {
//     position: 'absolute', bottom: 0, right: 0, backgroundColor: '#4A90E2',
//     borderRadius: 10, padding: 4
//   },
//   userId: { marginTop: 10, fontSize: 16, fontWeight: 'bold' },
//   menuContainer: { marginTop: 30 },
//   menuItem: {
//     flexDirection: 'row', alignItems: 'center', paddingVertical: 15,
//     borderBottomWidth: 1, borderBottomColor: '#E0E0E0'
//   },
//   menuText: { flex: 1, fontSize: 16, marginLeft: 10 }
// });

// export default ProfileScreen;

import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Modal,
    Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';

const ProfileScreen = () => {
    const navigation = useNavigation();
    const router = useRouter();
    const [logoutVisible, setLogoutVisible] = useState(false);

    const handleLogout = () => {
        setLogoutVisible(false);
        // Add actual logout logic here
        console.log('User logged out');
        // router.replace('/login');
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                <Ionicons name="arrow-back" size={24} color="black" />
            </TouchableOpacity>
            <Text style={styles.header}>My Profile</Text>

            {/* Profile Info */}
            <View style={styles.profileSection}>
                <View style={styles.avatarContainer}>
                    <Text style={styles.avatarText}>S</Text>
                    <TouchableOpacity style={styles.editIcon}>
                        <Ionicons name="create" size={16} color="white" />
                    </TouchableOpacity>
                </View>
                <Text style={styles.userId}>Uid-1234</Text>
            </View>

            {/* Menu Items */}
            <View style={styles.menuContainer}>
                <Pressable>
                    <MenuItem icon="person" label="Profile" onPress={() => router.push('/profile')} />
                </Pressable>

                <Pressable>
                    <MenuItem icon="card" label="Subscription" />
                </Pressable>

                <Pressable >
                    <MenuItem icon="lock-closed" label="Privacy Policy" onPress={() => router.push('/terms')} />
                </Pressable>

                <Pressable>
                    <MenuItem icon="help-circle" label="Help" />
                </Pressable>

                <Pressable >
                    <MenuItem icon="log-out" label="Logout" onPress={() => {
                        setLogoutVisible(true);
                        // Wait 300ms after modal closes
                    }} />
                </Pressable>
            </View>

            {/* Bottom Navigation (static for now) */}
            <View style={styles.bottomNav}>
                <TouchableOpacity>
                    <Ionicons name="home-outline" size={24} color="#4A90E2" />
                </TouchableOpacity>
                <TouchableOpacity>
                    <Ionicons name="calendar-outline" size={24} color="#4A90E2" />
                </TouchableOpacity>
                <TouchableOpacity>
                    <Ionicons name="person-circle" size={28} color="#4A90E2" />
                </TouchableOpacity>
            </View>

            {/* Logout Modal */}
            <Modal transparent={true} visible={logoutVisible} animationType="fade">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContainer}>
                        <Text style={styles.modalTitle}>Logout</Text>
                        <Text style={styles.modalMessage}>are you sure you want to log out?</Text>

                        <View style={styles.modalActions}>
                            <TouchableOpacity style={styles.cancelButton} onPress={() => setLogoutVisible(false)}>
                                <Text style={styles.cancelText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.logoutButton} onPress={() => {
                                handleLogout();
                                setTimeout(() => {
                                    router.replace("/");
                                }, 300);
                            }}
                            >
                                <Text style={styles.logoutText}>Yes, Logout</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const MenuItem = ({ icon, label, onPress }: { icon: any; label: string; onPress?: () => void }) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
        <Ionicons name={icon} size={24} color="#4A90E2" />
        <Text style={styles.menuText}>{label}</Text>
        <Ionicons name="chevron-forward" size={20} color="gray" />
    </TouchableOpacity>
);

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: 'white', paddingHorizontal: 20 },
    backButton: { position: 'absolute', top: 50, left: 20 },
    header: { fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginTop: 50 },
    profileSection: { alignItems: 'center', marginTop: 20 },
    avatarContainer: {
        width: 80, height: 80, borderRadius: 40, backgroundColor: '#DCE7FA',
        alignItems: 'center', justifyContent: 'center', position: 'relative'
    },
    avatarText: { fontSize: 30, fontWeight: 'bold', color: 'black' },
    editIcon: {
        position: 'absolute', bottom: 0, right: 0, backgroundColor: '#4A90E2',
        borderRadius: 10, padding: 4
    },
    userId: { marginTop: 10, fontSize: 16, fontWeight: 'bold' },
    menuContainer: { marginTop: 30 },
    menuItem: {
        flexDirection: 'row', alignItems: 'center', paddingVertical: 15,
        borderBottomWidth: 1, borderBottomColor: '#E0E0E0'
    },
    menuText: { flex: 1, fontSize: 16, marginLeft: 10 },

    // Bottom Nav
    bottomNav: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 60,
        backgroundColor: '#F7F9FD',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowOffset: { width: 0, height: -3 },
        shadowRadius: 6,
        elevation: 5,
    },

    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'flex-end',
    },
    modalContainer: {
        backgroundColor: 'white',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 20,
        paddingBottom: 40,
    },
    modalTitle: {
        fontSize: 18,
        color: '#4A90E2',
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10,
    },
    modalMessage: {
        fontSize: 14,
        textAlign: 'center',
        marginBottom: 20,
        color: '#333',
    },
    modalActions: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    cancelButton: {
        backgroundColor: '#F0F0F0',
        paddingVertical: 10,
        paddingHorizontal: 25,
        borderRadius: 10,
    },
    cancelText: {
        fontSize: 14,
        color: '#333',
    },
    logoutButton: {
        backgroundColor: '#4A90E2',
        paddingVertical: 10,
        paddingHorizontal: 25,
        borderRadius: 10,
    },
    logoutText: {
        fontSize: 14,
        color: 'white',
    },
});

export default ProfileScreen;