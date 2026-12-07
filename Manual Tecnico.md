# Manual Técnico de la Aplicación Móvil "Aprendiendo Inocente"

Este documento sirve como una guía técnica exhaustiva para la aplicación móvil **Aprendiendo Inocente**. Su propósito es proporcionar a los desarrolladores, tanto actuales como futuros, toda la información necesaria para comprender, mantener y extender el código base del proyecto de manera eficiente y coherente.

---

## 1. 📌 Información General del Proyecto

Esta sección ofrece una vista panorámica del proyecto, estableciendo su identidad y propósito.

- **Nombre del proyecto:** aprendiendo-inocente (app-mobile)
- **Descripción breve:** Aplicación móvil interactiva construida con React Native y Expo, diseñada para apoyar procesos de aprendizaje mediante fases de actividades lúdicas (Asociación, Selección, Clasificación, Denominación y Generalización).
- **Plataformas:** Android, iOS (soporte vía Expo).
- **Repositorio principal:** (Ver configuración en `.git`)
- **API Base:** `https://og-cp-api-develop.up.railway.app/api`

---

## 2. 📁 Estructura de Directorios

La organización del código sigue una estructura modular dentro del directorio `src/`, facilitando la separación de responsabilidades:

- **`.expo/`**: Configuraciones temporales y de caché de Expo.
- **`android/`**: Código nativo para la plataforma Android.
- **`src/`**: Directorio principal del código fuente.
  - **`api/`**: Contiene la lógica para las peticiones HTTP (Axios/Fetch).
    - `core/`: Wrappers base para `Query` y `Mutation`.
  - **`assets/`**: Recursos estáticos como imágenes, sonidos, fuentes y animaciones Lottie.
  - **`components/`**: Componentes UI reutilizables (Botones, Selectores, Modales, etc.).
  - **`context/`**: Contextos de React para estados globales específicos (ej. actividades, jugadores).
  - **`hooks/`**: Custom hooks para encapsular lógica reutilizable (ej. `useAuth`, `useProgress`).
  - **`i18n/`**: Configuración de internacionalización y archivos de traducción.
  - **`routes/`**: Definición de la navegación (Pública y Privada) usando React Navigation.
  - **`services/`**: Lógica de negocio y slices de Redux.
  - **`store/`**: Configuración central de Redux Toolkit y Redux Saga.
  - **`utils/`**: Funciones de utilidad, constantes y helpers.
  - **`views/`**: Pantallas (Screens) de la aplicación, organizadas por fases de actividades.

---

## 3. 🏗️ Arquitectura del Sistema

La aplicación utiliza una arquitectura moderna basada en tipo de fichero con componentes funcionales de React.

- **Gestión de Estado:**
  - **Redux Toolkit:** Para el estado global persistente (Autenticación, Jugadores).
  - **Redux Saga:** Para manejar efectos secundarios y lógica asíncrona compleja.
  - **React Context:** Para estados locales de flujo de actividades.
- **Navegación:** **React Navigation (Stack)**. Separa rutas públicas (Login) de privadas (Actividades).
- **Flujo de Datos:**
  1.  La Vista (View) dispara una acción.
  2.  La Saga intercepta la acción si requiere lógica asíncrona (ej. API).
  3.  El Reducer actualiza el estado en el Store.
  4.  La Vista se re-renderiza con los nuevos datos.

---

## 4. 🛠️ Stack Tecnológico

- **Framework:** React Native 0.76.9
- **Herramienta de Desarrollo:** Expo 52.0.49
- **Lenguaje:** JavaScript (ES6+)
- **Estado:** Redux Toolkit & Redux Saga
- **Estilos:** Estilos nativos (StyleSheet) y React Native Elements.
- **Formularios:** Formik & Yup
- **Internacionalización:** i18next & react-i18next
- **Animaciones:** Lottie React Native, React Native Reanimated, Animatable.

---

## 5. 🔧 Instalación y Configuración

Pasos para configurar el entorno de desarrollo local:

1.  **Requisitos previos:**
    - Node.js (Versión recomendada >= 20).
    - Expo Go en un dispositivo móvil o un emulador de Android/iOS.
    - Java SDK & Android Studio (para builds nativos).

2.  **Clonación del Repositorio:**
    ```bash
    git clone https://github.com/Camilo-rg/app-mobile/
    cd app-mobile
    ```

3.  **Instalación:**

    ```bash
    npm install
    ```

4.  **Ejecución:**

    ```bash
    npx expo start
    ```

5.  **Variables de Entorno:**
    Las constantes principales se encuentran en `src/utils/constants/environment.constants.js`.

---

## 6. 🎮 Módulos de Actividades (Fases)

La aplicación está estructurada en 5 fases principales, cada una con actividades específicas. El flujo de trabajo incluye:

- **Autenticación:** Acceso seguro para tutores/profesores mediante correo y contraseña.
- **Registro de Jugador:** Gestión de perfiles de niños (jugadores), permitiendo personalizar el seguimiento de su progreso.
- **Categorías:** Las actividades están organizadas por temas o categorías para facilitar el aprendizaje dirigido.

**Fases de Aprendizaje:**

1.  **Asociación:** Actividades para relacionar conceptos.
2.  **Selección:** Elección de elementos correctos entre múltiples opciones.
3.  **Clasificación:** Agrupación de objetos por categorías.
4.  **Denominación:** Identificación y nombramiento de elementos.
5.  **Generalización:** Aplicación de conceptos en contextos variados.

---

## 7. 🔐 Seguridad

- **Autenticación:** Basada en **JWT (JSON Web Tokens)**. El token se almacena en el estado de Redux y se adjunta a las cabeceras de las peticiones API.
- **Protección de Rutas:** Se utiliza un condicional en el navegador principal (`src/routes/index.js`) que verifica la existencia del token para permitir el acceso a las rutas privadas.

---

## 8. 🚀 Despliegue (Builds)

La aplicación se despliega utilizando la infraestructura de **Expo**, lo que facilita la distribución y actualización constante del proyecto.

- **Plataforma de Despliegue:** [Expo Dev](https://expo.dev/)
- **Gestión de Builds:** Se utiliza **EAS (Expo Application Services)** para generar binarios nativos de Android e iOS.
- **Comandos de Build:**
  - **Android:** `npm run eas:android` (Genera el APK/AAB según el perfil `aprendiApp`).
  - **Web:** `npm run web` (Pre-visualización web).
- **Publicación:** Las versiones de desarrollo y producción se suben a la cuenta de Expo para su fácil acceso mediante Expo Go o instalaciones directas.

---

## 9. 📄 Documentación de Código

- **Nomenclatura:**
  - Componentes: `PascalCase`
  - Funciones/Variables: `camelCase`
  - Constantes: `UPPER_SNAKE_CASE`
- **Traducciones:** Ubicadas en `src/i18n/resources/`, permitiendo extender la app a otros idiomas fácilmente.

---

## 10. 🧯 Mantenimiento y Soporte

Para asegurar la longevidad y calidad del proyecto, se deben seguir las siguientes directrices:

- **Buenas Prácticas de Código:**
  - Mantener componentes pequeños y con una única responsabilidad.
  - Utilizar hooks para separar la lógica de negocio de la UI.
  - Documentar funciones complejas y seguir las convenciones de nomenclatura (PascalCase para componentes, camelCase para funciones).
  - Realizar pruebas constantes en dispositivos físicos y emuladores.

- **Reporte de Bugs:** 
  Cualquier error o comportamiento inesperado debe ser reportado a través de **GitHub Issues**:
  [https://github.com/Camilo-rg/app-mobile/issues](https://github.com/Camilo-rg/app-mobile/issues)

- **Contacto y Soporte Técnico:**
  Para dudas técnicas, contribuciones o soporte directo, contactar a:
  - **Nombre:** Camilo David Ramirez Guerra
  - **Correo:** [camidaram17@gmail.com](mailto:camidaram17@gmail.com)

- **Actualización de Dependencias:** Se recomienda usar `npx expo install` para asegurar la compatibilidad de las librerías con la versión de Expo actual.

---

## 11. 📎 Anexos

- **Framework:** [Expo Documentation](https://docs.expo.dev/)
