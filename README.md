# TaskFlow

Aplicación móvil de gestión de tareas hecha con React Native y Expo (SDK 58).
Proyecto final del curso de Desarrollo de Aplicaciones de Coderhouse.

**Checkpoint 3:** formulario de creación de tareas con estado, validaciones y feedback visual.

## Pantallas

- `AddTaskScreen`: pantalla que carga `App.js`; formulario con título (mín. 5), descripción (mín. 10) y categoría.
- `ProfileScreen`: muestra el perfil con `ProfileCard`.
- `HomeScreen`: base para la lista de tareas; reutiliza `ProfileCard` con otros datos. Para verla, renderizala en `App.js`.

## Cómo ejecutarlo

Requisitos: Node.js LTS y Expo Go (compatible con SDK 58).

```bash
npm install
npx expo start
```

Escaneá el código QR con Expo Go (Android) o con la cámara (iOS), o presioná `a` para abrir un emulador Android.

## Estructura

```
App.js              Punto de entrada
src/
  assets/           Imágenes y fuentes
  components/       Componentes reutilizables
  screens/          Pantallas
  constants/        Colores y espaciados
```
# TaskFlow

