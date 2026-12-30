import { useEffect } from 'react';
import { BackHandler, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../constants/colors';
import { spacing } from '../constants/spacing';

export default function TaskDetailScreen({ task, onBack, onDelete }) {
  // El botón "atrás" de Android vuelve a la lista en lugar de cerrar la app
  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      onBack();
      return true;
    });
    return () => subscription.remove();
  }, [onBack]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.back}>← Volver</Text>
        </TouchableOpacity>
        <View style={styles.card}>
          <Text style={styles.title}>{task.title}</Text>
          <Text style={styles.label}>Descripción</Text>
          <Text style={styles.value}>{task.description}</Text>
          <Text style={styles.label}>Categoría</Text>
          <Text style={styles.value}>{task.category}</Text>
          <Text style={styles.label}>Fecha de creación</Text>
          <Text style={styles.value}>{task.createdAt.toLocaleDateString('es-AR')}</Text>
          <Text style={styles.label}>Estado</Text>
          <Text style={styles.value}>{task.completed ? 'Completada' : 'Pendiente'}</Text>
          <TouchableOpacity style={styles.delete} onPress={onDelete}>
            <Text style={styles.deleteText}>Eliminar tarea</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg },
  back: { color: colors.title, fontSize: 18, marginBottom: spacing.lg },
  card: { backgroundColor: colors.surface, borderRadius: 16, padding: spacing.lg },
  title: { color: colors.text, fontSize: 26, fontWeight: 'bold' },
  label: { color: colors.textMuted, fontWeight: '600', marginTop: spacing.md },
  value: { color: colors.text, fontSize: 16, marginTop: 4 },
  delete: {
    borderWidth: 2,
    borderColor: colors.error,
    borderRadius: 10,
    alignItems: 'center',
    padding: spacing.md,
    marginTop: spacing.lg,
  },
  deleteText: { color: colors.error, fontWeight: 'bold' },
});
