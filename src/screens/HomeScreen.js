import { useState } from 'react';
import { FlatList, KeyboardAvoidingView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import EmptyState from '../components/EmptyState';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';
import { colors } from '../constants/colors';
import { spacing } from '../constants/spacing';
import TaskDetailScreen from './TaskDetailScreen';

export default function HomeScreen() {
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);

  const addTask = (task) => setTasks((prev) => [task, ...prev]);

  const toggleTask = (id) =>
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task))
    );

  const deleteSelectedTask = () => {
    setTasks((prev) => prev.filter((task) => task.id !== selectedTask.id));
    setSelectedTask(null);
  };

  // Navegación simulada: si hay una tarea elegida, el detalle reemplaza a la lista
  if (selectedTask) {
    return (
      <TaskDetailScreen
        task={selectedTask}
        onBack={() => setSelectedTask(null)}
        onDelete={deleteSelectedTask}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView style={styles.container} behavior="padding">
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              onPress={() => setSelectedTask(item)}
              onToggle={() => toggleTask(item.id)}
            />
          )}
          ListHeaderComponent={
            <View style={styles.header}>
              <Text style={styles.heading}>Mis tareas</Text>
              <TaskForm onAddTask={addTask} />
            </View>
          }
          // Se muestra solo cuando tasks está vacío
          ListEmptyComponent={<EmptyState />}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg },
  header: { marginBottom: spacing.lg },
  heading: { color: colors.title, fontSize: 32, fontWeight: 'bold', marginBottom: spacing.lg },
});
