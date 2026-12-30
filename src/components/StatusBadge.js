import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/colors';

export default function StatusBadge({ label }) {
  return (
    <View style={styles.badge}>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: colors.accent,
    borderRadius: 999,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginTop: 32,
  },
  label: {
    color: colors.onAccent,
    fontSize: 15,
    fontWeight: '600',
  },
});
