import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { collection, addDoc } from "firebase/firestore";
import { db, auth } from "../services/firebase";

export default function AddHabitScreen({ navigation }: any) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [frequency, setFrequency] = useState("");

  const handleAddHabit = async () => {
    const user = auth.currentUser;
    if (!user) {
      Alert.alert("Error", "You must be logged in to add habits.");
      return;
    }

    if (!name.trim()) {
      Alert.alert("Error", "Habit name is required.");
      return;
    }

    try {
      await addDoc(collection(db, "habits"), {
        name,
        description,
        frequency,
        uid: user.uid,
        createdAt: new Date(),
      });
      Alert.alert("Success", "Habit added!");
      navigation.goBack();
    } catch (error: any) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌟 Add a New Habit 🌟</Text>
      <Text style={styles.subtitle}>
        Build routines that make you shine ✨
      </Text>

      <TextInput
        style={styles.input}
        placeholder="🌱 Habit Name"
        placeholderTextColor="#888"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="📝 Description"
        placeholderTextColor="#888"
        value={description}
        onChangeText={setDescription}
      />
      <TextInput
        style={styles.input}
        placeholder="📅 Frequency (e.g. Daily)"
        placeholderTextColor="#888"
        value={frequency}
        onChangeText={setFrequency}
      />

      {/* Save Button */}
      <TouchableOpacity style={[styles.smallButton, styles.saveButton]} onPress={handleAddHabit}>
        <Text style={styles.smallButtonText}>💾 Save Habit</Text>
      </TouchableOpacity>

      {/* Cancel Button */}
      <TouchableOpacity
        style={[styles.smallButton, styles.cancelButton]}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.smallButtonText}>❌ Cancel</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8e8f8", // pastel lavender/pink (consistent with Home & Login)
    padding: 20,
    justifyContent: "center",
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
  input: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  smallButton: {
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 10,
    alignItems: "center",
  },
  saveButton: {
    backgroundColor: "#ba68c8",
  },
  cancelButton: {
    backgroundColor: "#ba68c8",
  },
  smallButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
