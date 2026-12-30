import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProfileCard from '../components/ProfileCard';
import { colors } from '../constants/colors';
import { spacing } from '../constants/spacing';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Mis tareas</Text>
      <ProfileCard
        name="Ana Pérez"
        role="Colaboradora"
        image="https://placehold.co/200x200/png?text=AP"
      />
      <View style={styles.emptyBox}>
        <Text style={styles.emptyText}>Todavía no hay tareas</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  title: {
    color: colors.title,
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: spacing.lg,
  },
  emptyBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: colors.subtitle,
    fontSize: 16,
  },
});
