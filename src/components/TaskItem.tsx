import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";

export default function TaskItem({ item, toggleDone }: any) {
  return (
    <Pressable
      style={styles.taskBox}
      onPress={() => toggleDone(item.id)}
    >
      <Text
        style={[
          styles.taskText,
          item.done && styles.doneText,
        ]}
      >
        {item.text}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  taskBox: {
    backgroundColor: "#EEF2FF",
    padding: 18,
    marginBottom: 8,
    borderRadius: 4,
  },

  taskText: {
    fontSize: 18,
  },

  doneText: {
    textDecorationLine: "line-through",
    color: "gray",
  },
});