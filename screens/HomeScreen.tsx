import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Button } from "react-native";
import { db, auth } from "../firebaseconfig";
import { collection, onSnapshot, query, where, Timestamp } from "firebase/firestore";
import { HomeScreenProps } from "../navigation/MainTabNavigator";
import { Colors } from "../theme";

// Define the event type
interface EventItem {
  id: string;
  text: string;
  userId: string;
  createdAt: Timestamp; // Using Firestore Timestamp type
}

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const [events, setEvents] = useState<EventItem[]>([]);

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Button
          onPress={() => navigation.navigate('AddEvent')}
          title="Add"
          color={Colors.primary}
        />
      ),
    });
  }, [navigation]);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    const q = query(
      collection(db, "events"),
      where("userId", "==", user.uid)
    );

    const unsub = onSnapshot(q, (snapshot) => {
      const data: EventItem[] = snapshot.docs.map((doc) => {
        const data = doc.data() as Omit<EventItem, "id">;
        return {
          id: doc.id,
          text: data.text,
          userId: data.userId,
          createdAt: data.createdAt || Timestamp.now(),
        };
      });
      setEvents(data);
    });

    return unsub;
  }, []);

  const renderItem = ({ item }: { item: EventItem }) => (
    <TouchableOpacity onPress={() => navigation.navigate('EventDetail', { eventId: item.id })}>
      <View style={styles.eventItem}>
        <Text style={styles.eventText}>• {item.text}</Text>
        <Text style={styles.eventDate}>{item.createdAt?.toDate().toLocaleDateString()}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.emptyText}>No events found. Add one!</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundLight,
  },
  eventItem: {
    backgroundColor: Colors.textLight,
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  eventText: {
    fontSize: 16,
    color: Colors.textDark,
  },
  eventDate: {
    fontSize: 12,
    color: Colors.gray,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: Colors.gray,
  }
});

