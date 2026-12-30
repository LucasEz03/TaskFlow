import { useRef, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FormInput from '../components/FormInput';
import { colors } from '../constants/colors';
import { spacing } from '../constants/spacing';

const CATEGORIES = ['Personal', 'Trabajo', 'Estudio'];
const MIN_TITLE = 5;
const MIN_DESCRIPTION = 10;

// Devuelve un objeto con los errores; si está vacío, el formulario es válido
function validateForm(title, description, category) {
  const errors = {};

  if (!title.trim()) errors.title = 'El título es obligatorio.';
  else if (title.trim().length < MIN_TITLE)
    errors.title = `El título debe tener al menos ${MIN_TITLE} caracteres.`;

  if (!description.trim()) errors.description = 'La descripción es obligatoria.';
  else if (description.trim().length < MIN_DESCRIPTION)
    errors.description = `La descripción debe tener al menos ${MIN_DESCRIPTION} caracteres.`;

  if (!CATEGORIES.includes(category)) errors.category = 'Elegí una categoría.';

  return errors;
}

export default function AddTaskScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [touched, setTouched] = useState({ title: false, description: false });
  const [submitted, setSubmitted] = useState(false);
  const descriptionRef = useRef(null);

  const errors = validateForm(title, description, category);
  const isValid = Object.keys(errors).length === 0;
  // Se deshabilita recién después de un intento fallido, para que los errores puedan mostrarse
  const isDisabled = submitted && !isValid;

  // Un error se ve solo si el usuario ya pasó por el campo o intentó guardar
  const visibleError = (field) => (touched[field] || submitted ? errors[field] : undefined);
  const markTouched = (field) => setTouched((prev) => ({ ...prev, [field]: true }));

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setCategory(CATEGORIES[0]);
    setTouched({ title: false, description: false });
    setSubmitted(false);
  };

  const handleAddTask = () => {
    setSubmitted(true);
    if (!isValid) return;

    const task = {
      title: title.trim(),
      description: description.trim(),
      category,
      createdAt: new Date(),
    };
    console.log('Nueva tarea:', task);
    Alert.alert('Éxito', 'Tarea capturada localmente');
    resetForm();
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView style={styles.flex} behavior="padding">
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.heading}>Nueva tarea</Text>
          <View style={styles.card}>
            <FormInput
              label="Título"
              placeholder="Ej: Estudiar React Native"
              value={title}
              onChangeText={setTitle}
              onBlur={() => markTouched('title')}
              error={visibleError('title')}
              autoCapitalize="sentences"
              keyboardType="default"
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => descriptionRef.current?.focus()}
            />
            <FormInput
              ref={descriptionRef}
              label="Descripción"
              placeholder="¿Qué tenés que hacer?"
              value={description}
              onChangeText={setDescription}
              onBlur={() => markTouched('description')}
              error={visibleError('description')}
              autoCapitalize="sentences"
              returnKeyType="done"
              submitBehavior="blurAndSubmit"
              multiline
              style={styles.textArea}
            />

            <Text style={styles.label}>Categoría</Text>
            <View style={styles.categories}>
              {CATEGORIES.map((item) => (
                <TouchableOpacity
                  key={item}
                  style={[styles.chip, category === item && styles.chipSelected]}
                  onPress={() => setCategory(item)}
                >
                  <Text style={[styles.chipText, category === item && styles.chipTextSelected]}>
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            {errors.category ? <Text style={styles.error}>{errors.category}</Text> : null}

            <TouchableOpacity
              style={[styles.button, isDisabled && styles.buttonDisabled]}
              onPress={handleAddTask}
              disabled={isDisabled}
            >
              <Text style={styles.buttonText}>Guardar</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  content: { padding: spacing.lg },
  heading: {
    color: colors.title,
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: spacing.lg,
  },
  card: { backgroundColor: colors.surface, borderRadius: 16, padding: spacing.md },
  textArea: { minHeight: 100, textAlignVertical: 'top' },
  label: { color: colors.text, fontWeight: '600', marginBottom: spacing.sm },
  categories: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  chipSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { color: colors.text },
  chipTextSelected: { color: colors.title, fontWeight: '600' },
  error: { color: colors.error, fontSize: 13, marginTop: 4 },
  button: {
    backgroundColor: colors.secondary,
    borderRadius: 10,
    alignItems: 'center',
    padding: spacing.md,
    marginTop: spacing.lg,
  },
  buttonDisabled: { opacity: 0.5 },
  buttonText: { color: colors.title, fontSize: 16, fontWeight: 'bold' },
});
