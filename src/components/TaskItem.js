import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../constants/colors';
import { spacing } from '../constants/spacing';

export default function TaskItem({ task, onPress, onToggle }) {
  return (
    <View style={styles.card}>
      <TouchableOpacity style={styles.check} onPress={onToggle}>
        <Text style={styles.checkText}>{task.completed ? '✅' : '⬜'}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.info} onPress={onPress}>
        <Text style={[styles.title, task.completed && styles.done]}>{task.title}</Text>
        <Text style={styles.category}>{task.category}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  check: { paddingRight: spacing.md },
  checkText: { fontSize: 22 },
  info: { flex: 1 },
  title: { color: colors.text, fontSize: 18, fontWeight: 'bold' },
  done: { textDecorationLine: 'line-through', color: colors.textMuted },
  category: { color: colors.textMuted, marginTop: 4 },
});
