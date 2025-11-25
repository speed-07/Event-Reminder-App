import React from "react";
import { View, Text, StyleSheet, Button } from "react-native";
import { auth } from "../firebaseconfig";
import { signOut } from "firebase/auth";

export default function SettingsScreen({ navigation }: any) {
  const handleLogout = async () => {
    await signOut(auth);
    navigation.replace('Login');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>User Settings</Text>
        <Text style={styles.sectionText}>This section can include notification preferences, theme options, etc.</Text>
      </View>
      <View style={styles.buttonContainer}>
        <Button title="Logout" color="#007bff" onPress={handleLogout} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    alignSelf: 'center',
  },
  section: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    elevation: 1,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  sectionText: {
    fontSize: 14,
    color: '#666',
  },
  buttonContainer: {
    alignSelf: 'center',
    width: '50%',
  },
});
