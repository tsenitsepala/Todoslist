import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Pressable,
  Button,
  FlatList,
} from "react-native";

import TaskItem from "./src/components/TaskItem";
import { useTodos } from "./src/hooks/useTodos";

export default function App() {
  const [taskText, setTaskText] = useState("");

  const { tasks, addTask, toggleDone } = useTodos();

  const handleAddTask = () => {
    if (taskText.trim() === "") return;

    addTask(taskText);
    setTaskText("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Simple Todo</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Add a new task"
          value={taskText}
          onChangeText={setTaskText}
        />

        <Pressable
          style={styles.addButton}
          onPress={handleAddTask}
        >
          <Text style={styles.addButtonText}>Add</Text>
        </Pressable>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TaskItem item={item} toggleDone={toggleDone} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingTop: 40,
  },

  title: {
    backgroundColor: "#1a1756",
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    paddingVertical: 20,
  },

  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
  },

  input: {
    flex: 1,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 5,
    height: 45,
    paddingHorizontal: 10,
    marginRight: 10,
  },

  addButton: {
    backgroundColor: "#10B981",
    height: 40,
    paddingHorizontal: 18,
    justifyContent: "center",
    borderRadius: 5,
    alignItems: "center",
  },

  addButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },

  list: {
    paddingHorizontal: 10,
  },
});
