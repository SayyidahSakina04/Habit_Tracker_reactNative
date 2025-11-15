import React, { useEffect, useLayoutEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
  RefreshControl,
} from "react-native";
import { signOut } from "firebase/auth";
import { auth, db } from "../services/firebase";
import {
  collection,
  query,
  where,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { MaterialIcons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";

interface Habit {
  id: string;
  name: string;
  description: string;
  frequency: string;
  uid: string;
}

export default function HomeScreen({ navigation }: any) {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const user = auth.currentUser;

  // 👤 Logout button in header
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity
          onPress={async () => {
            await signOut(auth);
            navigation.replace("Login");
          }}
          style={{ marginRight: 15 }}
        >
          <Text style={{ color: "#6a1b9a", fontWeight: "600" }}>🚪 Logout</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  // 📥 Fetch habits
  const fetchHabits = async () => {
    try {
      if (!user) return;
      const q = query(collection(db, "habits"), where("uid", "==", user.uid));
      const querySnapshot = await getDocs(q);

      const habitList: Habit[] = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as Omit<Habit, "id">),
      }));
      setHabits(habitList);
    } catch (e) {
      console.error("Error fetching habits: ", e);
    }
  };

  // 🔄 Pull-to-refresh handler
  const onRefresh = async () => {
    setRefreshing(true);
    await fetchHabits();
    setRefreshing(false);
  };

  // 🔄 Refresh when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      fetchHabits();
    }, [user])
  );

  // 🗑️ Delete habit
  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, "habits", id));
      setHabits((prev) => prev.filter((h) => h.id !== id));
    } catch (e) {
      Alert.alert("Error", "Failed to delete habit.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌸 Your Habits 🌸</Text>
      <Text style={styles.subtitle}>Keep going, you’re doing amazing! 💪</Text>

      {habits.length === 0 ? (
        <Text style={styles.noHabits}>No habits yet. Add one! ✨</Text>
      ) : (
        <FlatList
          data={habits}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.habitCard}>
              <Text style={styles.habitName}>{item.name}</Text>
              <Text style={styles.habitDetails}>{item.description}</Text>
              <Text style={styles.habitDetails}>{item.frequency}</Text>

              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={[styles.smallButton, styles.editButton]}
                  onPress={() =>
                    navigation.navigate("EditHabit", { habit: item })
                  }
                >
                  <Text style={styles.smallButtonText}>Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.smallButton, styles.deleteButton]}
                  onPress={() => handleDelete(item.id)}
                >
                  <Text style={styles.smallButtonText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
          contentContainerStyle={{ paddingBottom: 100 }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}

      {/* ➕ Floating Add Habit Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate("AddHabit")}
      >
        <MaterialIcons name="add" size={28} color="white" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8e8f8",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    color: "#6a1b9a",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    color: "#8e44ad",
    marginBottom: 20,
  },
  noHabits: {
    fontSize: 18,
    textAlign: "center",
    marginTop: 40,
    color: "#6a1b9a",
  },
  habitCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  habitName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#4a148c",
  },
  habitDetails: {
    fontSize: 14,
    color: "#555",
    marginTop: 3,
  },
  buttonRow: {
    flexDirection: "row",
    marginTop: 10,
    gap: 10,
  },
  smallButton: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: "center",
  },
  editButton: {
    backgroundColor: "#8e44ad",
  },
  deleteButton: {
    backgroundColor: "#E53935",
  },
  smallButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 40,
    backgroundColor: "#ba68c8",
    borderRadius: 30,
    width: 60,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
});
