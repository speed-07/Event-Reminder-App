
import React, { useCallback, useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  RefreshControl,
  Pressable,
} from "react-native";
import { collection, getDocs, query, where } from "firebase/firestore";
import { EventListScreenProps } from "../App";
import { db, auth } from "../firebaseconfig";
import { signOut, onAuthStateChanged, User } from "firebase/auth";

type Event = {
  id: string;
  text: string;
  date: { seconds: number; nanoseconds: number };
};

export default function EventListScreen({ navigation }: EventListScreenProps) {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
      } else {
        navigation.replace("Login");
      }
    });

    return unsubscribe;
  }, []);

  const fetchEvents = useCallback(async () => {
    if (!user) return;

    setLoading(true);
    setError(null);
    try {
      const q = query(collection(db, "events"), where("userId", "==", user.uid));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Event[];
      setEvents(data);
    } catch (e) {
      setError("Failed to fetch events.");
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      fetchEvents();
    }
  }, [user, fetchEvents]);

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={handleLogout} style={{ marginRight: 10 }}>
          <Text style={{ color: "#007bff", fontWeight: "600" }}>Logout</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  const handleLogout = async () => {
    await signOut(auth);
    navigation.replace("Login");
  };

  const renderItem = ({ item }: { item: Event }) => {
    return (
      <Pressable
        style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
        onPress={() => navigation.navigate("EventDetail", { eventId: item.id })}
      >
        <Text style={styles.cardTitle}>{item.text}</Text>
        <Text style={styles.cardDate}>
          {item.date ? new Date(item.date.seconds * 1000).toLocaleString() : "No date"}
        </Text>
      </Pressable>
    );
  };

  const renderContent = () => {
    if (loading) {
      return (
        <ActivityIndicator style={styles.centered} size="large" color="#007bff" />
      );
    }

    if (error) {
      return <Text style={styles.centeredText}>{error}</Text>;
    }

    if (events.length === 0) {
      return <Text style={styles.centeredText}>No events found. Add one to get started!</Text>;
    }

    return (
      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchEvents} />}
      />
    );
  };

  return (
    <View style={styles.container}>
      {renderContent()}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate("AddEvent", {})}
        activeOpacity={0.7}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  centeredText: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
    color: "#666",
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 12,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  cardPressed: {
    backgroundColor: "#e6f0ff",
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 6,
    fontFamily: "System",
    color: "#222",
  },
  cardDate: {
    fontSize: 14,
    color: "#888",
    fontFamily: "System",
  },
  fab: {
    position: "absolute",
    width: 60,
    height: 60,
    alignItems: "center",
    justifyContent: "center",
    right: 20,
    bottom: 20,
    backgroundColor: "#007bff",
    borderRadius: 30,
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 7,
  },
  fabText: {
    fontSize: 30,
    color: "white",
    fontWeight: "700",
    lineHeight: 30,
  },
});
