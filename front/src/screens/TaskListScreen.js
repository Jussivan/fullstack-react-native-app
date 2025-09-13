import React, { useEffect, useState } from 'react';
import { View, FlatList, ActivityIndicator, Alert } from 'react-native';
import TaskItem from '../components/TaskItem';
import Button from '../components/Button';
import { getTasks, updateTask, deleteTask } from '../services/api';

const TaskListScreen = ({ navigation }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadTasks = async () => {
    setLoading(true);
    try {
      const data = await getTasks();
      setTasks(data);
    } catch {
      Alert.alert('Erro', 'Não foi possível carregar as tarefas');
    }
    setLoading(false);
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadTasks);
    return unsubscribe;
  }, [navigation]);

  const handleToggle = async (task) => {
    try {
      await updateTask(task.id, { ...task, completed: !task.completed });
      loadTasks();
    } catch {
      Alert.alert('Erro', 'Não foi possível atualizar a tarefa');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      loadTasks();
    } catch {
      Alert.alert('Erro', 'Não foi possível excluir a tarefa');
    }
  };

  const handleEdit = (task) => {
    navigation.navigate('TaskForm', { task });
  };

  if (loading) return <ActivityIndicator style={{ flex: 1 }} />;

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={tasks}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        )}
      />
      <Button title="Nova Tarefa" onPress={() => navigation.navigate('TaskForm')} style={{ margin: 16 }} />
    </View>
  );
};

export default TaskListScreen;
