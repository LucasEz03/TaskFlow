import { StyleSheet, Text, View } from 'react-native';
import StatusBadge from '../components/StatusBadge';
import { colors } from '../constants/colors';

export default function WelcomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>TaskFlow</Text>
      <Text style={styles.subtitle}>Checkpoint 1: Estructura Base</Text>
      <StatusBadge label="Estructura base lista" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
    padding: 24,
  },
  title: {
    color: colors.title,
    fontSize: 48,
    fontWeight: 'bold',
  },
  subtitle: {
    color: colors.subtitle,
    fontSize: 18,
    marginTop: 8,
    textAlign: 'center',
  },
});
