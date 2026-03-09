import React, { useState } from "react";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Task } from "../types/Task";

interface Props {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TaskCard: React.FC<Props> = ({ task, onToggle, onDelete }) => {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <>
      {/* CARD */}
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.8}
        onPress={() => setModalVisible(true)}
      >
        {/* Checkbox */}
        <TouchableOpacity
          style={[styles.checkbox, task.completed && styles.checked]}
          onPress={() => onToggle(task.id)}
        />

        {/* Content */}
        <View style={styles.content}>
          <Text style={[styles.title, task.completed && styles.completedText]}>
            {task.title}
          </Text>

          <Text style={styles.category}>{task.category}</Text>
        </View>

        {/* Delete */}
        <TouchableOpacity onPress={() => onDelete(task.id)}>
          <Text style={styles.delete}>✕</Text>
        </TouchableOpacity>
      </TouchableOpacity>

      {/* MODAL POPUP */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>{task.title}</Text>

            <Text style={styles.modalCategory}>Category: {task.category}</Text>

            <Text style={styles.modalDescription}>
              {task.description || "No description provided."}
            </Text>

            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setModalVisible(false)}
            >
              <Text style={{ color: "#fff" }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
};

export default TaskCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 18,
    marginBottom: 12,
    elevation: 3,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#4F46E5",
    marginRight: 12,
  },
  checked: {
    backgroundColor: "#4F46E5",
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
  },
  completedText: {
    textDecorationLine: "line-through",
    color: "gray",
  },
  category: {
    fontSize: 12,
    color: "#4F46E5",
    marginTop: 3,
  },
  delete: {
    color: "#EF4444",
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 10,
  },

  /* MODAL STYLES */
  modalBackground: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    backgroundColor: "#fff",
    width: "90%",
    padding: 20,
    borderRadius: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },
  modalCategory: {
    fontSize: 14,
    color: "#4F46E5",
    marginBottom: 15,
  },
  modalDescription: {
    fontSize: 15,
    color: "#374151",
    marginBottom: 20,
  },
  closeBtn: {
    backgroundColor: "#4F46E5",
    padding: 12,
    borderRadius: 15,
    alignItems: "center",
  },
});
