import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProfileCard from '../components/ProfileCard';
import { colors } from '../constants/colors';
import { spacing } from '../constants/spacing';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Mi perfil</Text>
      <ProfileCard
        name="Lucas Echeverz"
        role="Estudiante de Desarrollo de Aplicaciones"
        image="https://placehold.co/200x200/png?text=L"
      />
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
});
