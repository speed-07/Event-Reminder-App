import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function AboutScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Event Reminder App</Text>
      <Text style={styles.version}>Version 1.0.0</Text>
      <Text style={styles.description}>
        This app helps you create, manage, and get reminders for your important events. Stay organized and never miss an important date!
      </Text>
      <Text style={styles.sectionTitle}>Contact</Text>
      <Text style={styles.contact}>Developer: Sahil</Text>
      <Text style={styles.contact}>Email: sahil@example.com</Text>
      <Text style={styles.contact}>Website: www.example.com</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f5f5f5',
    flexGrow: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 5,
    color: '#333',
  },
  version: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  description: {
    fontSize: 16,
    color: '#444',
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: '#333',
  },
  contact: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
});
