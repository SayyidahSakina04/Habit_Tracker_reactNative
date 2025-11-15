import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../services/firebase";

export default function EditHabitScreen({ route, navigation }: any) {
  const { habit } = route.params;
  const [name, setName] = useState(habit.name);
  const [description, setDescription] = useState(habit.description);
  const [frequency, setFrequency] = useState(habit.frequency);

  const handleUpdate = async () => {
    try {
      const habitRef = doc(db, "habits", habit.id);
      await updateDoc(habitRef, { name, description, frequency });
      Alert.alert("Success", "Habit updated!");
      navigation.goBack();
    } catch (e: any) {
      Alert.alert("Error", e.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>✏️ Edit Habit</Text>
      <Text style={styles.subtitle}>Update your routine details</Text>

      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="🌱 Habit Name"
        placeholderTextColor="#888"
      />
      <TextInput
        style={styles.input}
        value={description}
        onChangeText={setDescription}
        placeholder="📝 Description"
        placeholderTextColor="#888"
      />
      <TextInput
        style={styles.input}
        value={frequency}
        onChangeText={setFrequency}
        placeholder="📅 Frequency (e.g. Daily)"
        placeholderTextColor="#888"
      />

      {/* Update button */}
      <TouchableOpacity style={[styles.smallButton, styles.updateButton]} onPress={handleUpdate}>
        <Text style={styles.smallButtonText}>💾 Update Habit</Text>
      </TouchableOpacity>

      {/* Cancel button */}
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
    backgroundColor: "#f8e8f8", // same theme as Home/Add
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
  updateButton: {
    backgroundColor: "#8e44ad", // purple (same as edit button on Home)
  },
  cancelButton: {
    backgroundColor: "#E53935", // red
  },
  smallButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
