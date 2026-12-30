import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/colors';
import { spacing } from '../constants/spacing';

export default function EmptyState() {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>📝</Text>
      <Text style={styles.message}>
        ¡No tienes tareas pendientes! Empieza por crear una arriba.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', padding: spacing.lg },
  icon: { fontSize: 48, marginBottom: spacing.sm },
  message: { color: colors.title, fontSize: 16, textAlign: 'center' },
});
