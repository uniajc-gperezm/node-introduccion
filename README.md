# Project Test - Node.js Workshop

Este es un proyecto de práctica para el curso de Desarrollo Web (WEB-611). El proyecto demuestra la configuración básica de un entorno de Node.js, incluyendo un servidor HTTP simple y el uso de dependencias externas.

## Scripts Disponibles

- `npm run server`: Inicia el servidor HTTP en `http://127.0.0.1:3000`.
- `npm run start:dev`: Inicia el entorno de desarrollo utilizando `nodemon`.
- `npm run autor`: Muestra el nombre del autor.

---

## Conceptos Clave del Ecosistema Node.js

### ¿Qué es npm?
**npm (Node Package Manager)** es el gestor de paquetes por defecto para Node.js. Es una herramienta de línea de comandos que permite a los desarrolladores instalar, compartir y gestionar dependencias (librerías/módulos) en sus proyectos. También sirve como un registro masivo de software de código abierto.

### ¿Qué es npx?
**npx (Node Package Runner)** es una herramienta que viene instalada con npm (a partir de la versión 5.2.0). Permite ejecutar paquetes de Node.js sin necesidad de instalarlos globalmente en el sistema. Es ideal para ejecutar herramientas de un solo uso o binarios locales que están en `node_modules`.

### ¿Qué es nvm?
**nvm (Node Version Manager)** es una herramienta utilizada para gestionar múltiples versiones de Node.js en una misma máquina. Permite instalar, desinstalar y cambiar entre versiones de Node.js fácilmente, lo cual es crucial cuando trabajas en diferentes proyectos que requieren versiones específicas del entorno de ejecución.

---

## Gestión de Dependencias

### package.json vs package-lock.json

- **package.json**: Es el "manifiesto" del proyecto. Contiene metadatos (nombre, versión), scripts de ejecución y la lista de dependencias que el proyecto necesita. Define los rangos de versiones que son aceptables para las librerías.
- **package-lock.json**: Se genera automáticamente cuando se instalan paquetes. Describe el árbol exacto de dependencias generado, asegurando que cada instalación (en diferentes máquinas o momentos) instale exactamente las mismas versiones de cada paquete y sus sub-dependencias. **Garantiza la reproducibilidad.**

---

## Semantic Versioning (SemVer)

El versionamiento semántico sigue el formato `MAJOR.MINOR.PATCH` (Ejemplo: `1.4.2`):
- **MAJOR**: Cambios incompatibles con versiones anteriores.
- **MINOR**: Nuevas funcionalidades compatibles con versiones anteriores.
- **PATCH**: Corrección de errores compatible con versiones anteriores.

### Símbolos Especiales:

- **Caret (^)**: Permite actualizaciones que no cambien el número de la izquierda más significativo (distinto de cero). 
  - Ejemplo: `^1.2.3` permite actualizar a `1.3.0` o `1.9.9`, pero **no** a `2.0.0`. Es el comportamiento por defecto de npm.
- **Tilde (~)**: Permite actualizaciones solo en el nivel de parche (PATCH).
  - Ejemplo: `~1.2.3` permite actualizar a `1.2.4` o `1.2.9`, pero **no** a `1.3.0`. Se usa cuando se quiere mayor estabilidad y solo recibir correcciones de errores.
