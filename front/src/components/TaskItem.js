import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const TaskItem = ({ task, onToggle, onDelete, onEdit }) => (
  <View style={styles.container}>
    <TouchableOpacity onPress={() => onToggle(task)}>
      <Text style={[styles.title, task.completed && styles.completed]}>
        {task.title}
      </Text>
    </TouchableOpacity>
    <View style={styles.actions}>
      <TouchableOpacity onPress={() => onEdit(task)}>
        <Text style={styles.edit}>Editar</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => onDelete(task.id)}>
        <Text style={styles.delete}>Excluir</Text>
      </TouchableOpacity>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 12, borderBottomWidth: 1, borderColor: '#eee' },
  title: { fontSize: 16 },
  completed: { textDecorationLine: 'line-through', color: '#aaa' },
  actions: { flexDirection: 'row' },
  edit: { marginRight: 16, color: '#007bff' },
  delete: { color: '#ff3333' },
});

export default TaskItem;
