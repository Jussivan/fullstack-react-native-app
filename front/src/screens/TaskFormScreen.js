import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Alert } from 'react-native';
import Button from '../components/Button';
import { createTask, updateTask } from '../services/api';

const TaskFormScreen = ({ navigation, route }) => {
  const editing = !!route.params?.task;
  const [title, setTitle] = useState(route.params?.task?.title || '');

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Atenção', 'O título é obrigatório');
      return;
    }
    try {
      if (editing) {
        await updateTask(route.params.task.id, { ...route.params.task, title });
      } else {
        await createTask({ title, completed: false });
      }
      navigation.goBack();
    } catch {
      Alert.alert('Erro', 'Não foi possível salvar a tarefa');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Título da tarefa"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />
      <Button title={editing ? 'Salvar' : 'Adicionar'} onPress={handleSave} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 12, marginBottom: 16 },
});

export default TaskFormScreen;
