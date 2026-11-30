# Proyecto Final - Programación de Componentes (React + Firebase)

Aplicación web y móvil desarrollada en **React** (con Vite y Bootstrap 5) integrada con los servicios en la nube de **Firebase** (Authentication y Cloud Firestore), desplegada en web y empaquetada para Android mediante **Apache Cordova**.

---

## Evaluación por Ejercicio

### Ejercicio 1: Catálogo de Productos y Carrito de Compras
- **Arquitectura de Componentes:** Separación explícita entre componente Padre (`src/components/Ejercicio1.jsx`, implementado como `React.Component`) y componente Hijo (`src/components/ProductoItem.jsx`).
- **Comunicación y Estado:** Uso de `this.state` y actualización inmutable del carrito mediante `this.setState({})`. Paso de datos mediante `props` y eventos hacia el padre mediante funciones callback.
- **Renderizado:** Uso de `map()` para listar dinámicamente el catálogo de productos y los ítems agregados al carrito con cálculo automático del total.

### Ejercicio 2: Formulario Validado y Persistencia en Cloud Firestore
- **Formulario Controlado:** Gestión de entradas mediante estado de React (`useState`).
- **Validaciones:** Configuración de `simple-react-validator` con mensajes personalizados en español (`required`, `email`, `min`).
- **Base de Datos en la Nube:** Conexión a Firebase (`src/firebase.js`) para almacenar (`addDoc`), consultar (`getDocs`) y eliminar (`deleteDoc`) registros en la colección `contactos` de **Cloud Firestore**.

### Ejercicio 3: Autenticación, Estilización y Gestor de Archivos (Web + APK)
- **Interfaz:** Diseño responsivo estilizado íntegramente con **Bootstrap 5**.
- **Autenticación:** Registro de nuevos usuarios, inicio y cierre de sesión con **Firebase Authentication** (`createUserWithEmailAndPassword`, `signInWithEmailAndPassword`, `signOut`, `onAuthStateChanged`).
- **Almacenamiento de Archivos:** Carga, vista previa de imágenes, descarga y eliminación de archivos en la nube mediante codificación Base64 en Firestore (solución gratuita equivalente ante la restricción de facturación Blaze de Cloud Storage).
- **Empaquetado Móvil:** Configuración de Apache Cordova, Gradle y Android Studio para exportación y firma de APK.

---

## Estructura del Proyecto

```text
├── public/
├── src/
│   ├── components/
│   │   ├── Ejercicio1.jsx
│   │   ├── ProductoItem.jsx
│   │   ├── Ejercicio2.jsx
│   │   └── Ejercicio3.jsx
│   ├── App.jsx
│   ├── firebase.js
│   └── main.jsx
├── index.html
├── package.json
└── README.md