import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import * as DocumentPicker from "expo-document-picker";

const AppointmentsScreen = () => {
  const [selectedTab, setSelectedTab] = useState("ongoing");
  const [reviewer, setReviewer] = useState("");
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");
  const [history, setHistory] = useState([]);

  const handleFileChange = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({ type: "*/*" });
      if (!result.canceled && result.assets.length > 0) {
        setFile(result.assets[0].name);
      }
    } catch (error) {
      console.error("Error picking file:", error);
    }
  };

  const handleSubmit = () => {
    if (reviewer && file) {
      setStatus("Sent and Approved");
      setHistory([
        ...history,
        { date: "May 22, 2023", time: "10:00 - 12:00 AM", file, reviewer },
      ]);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity style={styles.backIconWrapper}>
          <Image
            source={require("../assets/images/back.png")}
            style={styles.backIcon}
          />
        </TouchableOpacity>
        <Text style={styles.header}>Doorstep Appointments</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          onPress={() => setSelectedTab("ongoing")}
          style={[styles.tab, selectedTab === "ongoing" && styles.activeTab]}
        >
          <Text
            style={[
              styles.tabText,
              selectedTab === "ongoing" && styles.activeTabText,
            ]}
          >
            On-Going
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setSelectedTab("history")}
          style={[styles.tab, selectedTab === "history" && styles.activeTab]}
        >
          <Text
            style={[
              styles.tabText,
              selectedTab === "history" && styles.activeTabText,
            ]}
          >
            History
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View style={{ flex: 1 }}>
        {selectedTab === "ongoing" ? (
          <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
            <View style={styles.card}>
              <Text style={styles.label}>Patient Name: ABC</Text>
              <Text style={styles.label}>Date: May 22, 2023</Text>
              <Text style={styles.label}>Time: 10:00 - 12:00 AM</Text>

              <View style={styles.uploadRow}>
                <Text style={styles.label}>Upload Prescription for Review:</Text>
                <TouchableOpacity
                  onPress={handleFileChange}
                  style={styles.uploadButton}
                >
                  <Text style={styles.uploadButtonText}>Upload</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.label}>Choose Reviewer:</Text>
              <Picker
                selectedValue={reviewer}
                onValueChange={(itemValue) => setReviewer(itemValue)}
                style={styles.picker}
              >
                <Picker.Item label="Choose Reviewer" value="" />
                <Picker.Item label="Dr. ABC" value="Dr. ABC" />
              </Picker>

              <TouchableOpacity onPress={handleSubmit} style={styles.submitButton}>
                <Text style={styles.submitButtonText}>Send</Text>
              </TouchableOpacity>

              {status && <Text style={styles.status}>Status: {status}</Text>}
            </View>
          </ScrollView>
        ) : (
          <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
            {history.map((item, index) => (
              <View key={index} style={styles.card}>
                <Text style={styles.label}>Patient Name: ABC</Text>
                <Text style={styles.label}>Date: {item.date}</Text>
                <Text style={styles.label}>Time: {item.time}</Text>
                <Text style={styles.label}>Prescription for Review: Uploaded</Text>
                <View style={styles.reviewerBox}>
                  <Text style={styles.reviewerText}>Reviewer: {item.reviewer}</Text>
                </View>
              </View>
            ))}
          </ScrollView>
        )}
      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Image
            source={require("../assets/images/home.png")}
            style={styles.icon}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Image
            source={require("../assets/images/calendar.png")}
            style={[styles.icon, styles.activeIcon]}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Image
            source={require("../assets/images/profile.png")}
            style={styles.icon}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  headerRow: {
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    marginBottom: 10,
  },

  backIconWrapper: {
    position: "absolute",
    left: 0,
    top: 10,
    paddingLeft: 10,
    zIndex: 1,
  },

  backIcon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
  },

  header: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
    textAlign: "center",
  },

  tabContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    borderBottomWidth: 1,
    borderTopWidth: 1,
    borderColor: "#000",
  },

  tab: {
    padding: 10,
    flex: 1,
    alignItems: "center",
  },

  activeTab: {
    backgroundColor: "#f1f1f1",
  },

  tabText: {
    fontSize: 16,
    color: "#000",
  },

  activeTabText: {
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 10,
    marginHorizontal: 10,
  },

  label: {
    fontSize: 16,
    marginBottom: 5,
    color: "#333",
  },

  uploadRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  uploadButton: {
    padding: 8,
    backgroundColor: "#18A0FB",
    borderRadius: 5,
  },

  uploadButtonText: {
    color: "#fff",
    textAlign: "center",
  },

  picker: {
    backgroundColor: "#fff",
    borderRadius: 5,
    marginBottom: 10,
  },

  submitButton: {
    backgroundColor: "#18A0FB",
    padding: 10,
    borderRadius: 20,
    marginTop: 10,
    width: 160,
    alignSelf: "center",
  },

  submitButtonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },

  status: {
    marginTop: 10,
    color: "#000",
    fontWeight: "bold",
  },

  reviewerBox: {
    borderWidth: 1,
    borderRadius: 15,
    padding: 10,
    marginTop: 5,
    backgroundColor: "#fff",
  },

  reviewerText: {
    fontSize: 16,
    color: "#333",
  },

  bottomNav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    height: 60,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderColor: "#ccc",
  },

  navItem: {
    flex: 1,
    alignItems: "center",
  },

  icon: {
    width: 24,
    height: 24,
    resizeMode: "contain",
  },

  activeIcon: {
    tintColor: "#18A0FB",
  },
});

export default AppointmentsScreen;
