import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import TaskListScreen from '../screens/TaskListScreen';
import TaskFormScreen from '../screens/TaskFormScreen';

const Stack = createStackNavigator();

const AppNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator>
      <Stack.Screen name="Tarefas" component={TaskListScreen} />
      <Stack.Screen name="TaskForm" component={TaskFormScreen} options={{ title: 'Nova/Editar Tarefa' }} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default AppNavigator;
