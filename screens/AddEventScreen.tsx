import React, { useState, useEffect } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  Alert,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Platform,
} from "react-native";
import { addDoc, collection, doc, updateDoc } from "firebase/firestore";
import { db, auth } from "../firebaseconfig";
import DateTimePicker from "@react-native-community/datetimepicker";
import { AddEventScreenProps } from "../navigation/MainTabNavigator";
import { Colors } from "../theme"; // Import Colors

export default function AddEventScreen({ route, navigation }: AddEventScreenProps) {
  const isEditing = route.params?.eventId ? true : false;
  const [eventText, setEventText] = useState(route.params?.eventText || "");
  const [eventDate, setEventDate] = useState(route.params?.eventDate || new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    navigation.setOptions({
      title: isEditing ? 'Edit Event' : 'Add New Event',
    });
  }, [isEditing, navigation]);

  const handleSaveEvent = async () => {
    if (eventText.trim() === "") {
      Alert.alert("Invalid Input", "Please enter a title for your event.");
      return;
    }

    setLoading(true);
    try {
      if (isEditing && route.params?.eventId) {
        const eventRef = doc(db, "events", route.params.eventId);
        await updateDoc(eventRef, {
          text: eventText,
          date: eventDate,
        });
        Alert.alert("Success", "Event updated successfully", [
          { text: "OK", onPress: () => navigation.goBack() },
        ]);
      } else {
        await addDoc(collection(db, "events"), {
          text: eventText,
          date: eventDate,
          userId: auth.currentUser?.uid,
        });
        Alert.alert("Success", "Event added successfully", [
          { text: "OK", onPress: () => navigation.goBack() },
        ]);
      }
    } catch (error) {
      Alert.alert("Error", "Failed to save event. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || eventDate;
    setShowPicker(Platform.OS === "ios");
    setEventDate(currentDate);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{isEditing ? "Edit Event" : "Add New Event"}</Text>
      <TextInput
        placeholder="Event Title"
        value={eventText}
        onChangeText={setEventText}
        style={styles.input}
        editable={!loading}
        placeholderTextColor={Colors.gray}
      />
      <TouchableOpacity
        onPress={() => setShowPicker(true)}
        style={styles.dateButton}
        disabled={loading}
        activeOpacity={0.7}
      >
        <Text style={styles.dateButtonText}>
          {`Date: ${eventDate.toLocaleDateString()} ${eventDate.toLocaleTimeString()}`}
        </Text>
      </TouchableOpacity>

      {showPicker && (
        <DateTimePicker
          value={eventDate}
          mode="datetime"
          display="default"
          onChange={onDateChange}
        />
      )}

      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleSaveEvent}
        disabled={loading}
        activeOpacity={0.8}
      >
        {loading ? (
          <ActivityIndicator color={Colors.textLight} />
        ) : (
          <Text style={styles.buttonText}>{isEditing ? "Save Changes" : "Add Event"}</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: Colors.backgroundLight,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: Colors.textDark,
    fontFamily: "System",
  },
  input: {
    backgroundColor: Colors.textLight,
    paddingHorizontal: 15,
    paddingVertical: 14,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: Colors.gray,
    fontSize: 16,
    fontFamily: "System",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  dateButton: {
    backgroundColor: Colors.textLight,
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.gray,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  dateButtonText: {
    color: Colors.textDark,
    textAlign: "center",
    fontSize: 16,
    fontFamily: "System",
  },
  button: {
    backgroundColor: Colors.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  buttonDisabled: {
    backgroundColor: Colors.gray,
  },
  buttonText: {
    color: Colors.textLight,
    fontWeight: "bold",
    fontSize: 18,
    fontFamily: "System",
  },
});
