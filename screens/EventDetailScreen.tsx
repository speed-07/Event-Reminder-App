import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator, Alert, TouchableOpacity } from "react-native";
import { doc, getDoc, deleteDoc } from "firebase/firestore";
import { db } from "../firebaseconfig";
import { EventDetailScreenProps } from "../navigation/MainTabNavigator";
import { Colors } from "../theme"; // Import Colors

type Event = {
  id: string;
  text: string;
  date: { seconds: number; nanoseconds: number };
  description?: string;
};

export default function EventDetailScreen({ route, navigation }: EventDetailScreenProps) {
  const { eventId } = route.params;
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEvent = async () => {
      setLoading(true);
      setError(null);
      try {
        const docRef = doc(db, "events", eventId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setEvent({ id: docSnap.id, ...docSnap.data() } as Event);
        } else {
          setError("Event not found");
        }
      } catch (e) {
        setError("Failed to load event");
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [eventId]);

  const handleDelete = () => {
    Alert.alert(
      "Delete Event",
      "Are you sure you want to delete this event?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          onPress: async () => {
            try {
              await deleteDoc(doc(db, "events", eventId));
              Alert.alert("Success", "Event deleted successfully!");
              navigation.goBack();
            } catch (error) {
              Alert.alert("Error", "Failed to delete event. Please try again.");
            }
          },
          style: "destructive",
        },
      ],
      { cancelable: false }
    );
  };

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={() => navigation.navigate('AddEvent', { eventId: event?.id, eventText: event?.text, eventDate: event?.date ? new Date(event.date.seconds * 1000) : new Date() })}>
          <Text style={{ color: Colors.primary, fontSize: 16, marginRight: 10 }}>Edit</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation, event]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  if (!event) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>No event data available</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{event.text}</Text>
      <Text style={styles.date}>
        {event.date ? new Date(event.date.seconds * 1000).toLocaleString() : "No date"}
      </Text>
      {event.description && <Text style={styles.description}>{event.description}</Text>}
      <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
        <Text style={styles.deleteButtonText}>Delete Event</Text>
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
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 15,
    color: Colors.textDark,
  },
  date: {
    fontSize: 16,
    color: Colors.gray,
    marginBottom: 20,
  },
  description: {
    fontSize: 16,
    color: Colors.textDark,
  },
  errorText: {
    color: Colors.error,
    fontSize: 16,
  },
  deleteButton: {
    backgroundColor: Colors.danger,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  deleteButtonText: {
    color: Colors.textLight,
    fontWeight: 'bold',
    fontSize: 18,
  },
});
