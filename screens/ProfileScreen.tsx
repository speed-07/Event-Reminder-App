import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator, Button } from "react-native";
import { auth } from "../firebaseconfig";
import { onAuthStateChanged, signOut, User } from "firebase/auth";

export default function ProfileScreen({ navigation }: any) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
      } else {
        navigation.replace('Login');
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigation.replace('Login');
  };

  if(loading) {
    return (
      <View style={styles.containerCentered}>
        <ActivityIndicator size="large" color="#007bff" />
      </View>
    );
  }

  if (!user) {
    return (
      <View style={styles.containerCentered}>
        <Text>User not logged in</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <View style={styles.infoSection}>
        <Text style={styles.label}>Email:</Text>
        <Text style={styles.info}>{user.email}</Text>
      </View>
      <View style={styles.infoSection}>
        <Text style={styles.label}>User ID:</Text>
        <Text style={styles.info}>{user.uid}</Text>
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
    backgroundColor: "#f5f5f5",
  },
  containerCentered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
    alignSelf: "center",
  },
  infoSection: {
    marginBottom: 15,
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    elevation: 1,
  },
  label: {
    fontSize: 14,
    color: "#666",
    marginBottom: 5,
  },
  info: {
    fontSize: 18,
    color: "#333",
  },
  buttonContainer: {
    marginTop: 30,
    alignSelf: "center",
    width: "50%",
  },
});
