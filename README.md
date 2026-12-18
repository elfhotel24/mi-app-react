# mi-app-react - Práctica de Utilidades Web en React

Aplicación web desarrollada con **React** y **React Router DOM** que reúne varias herramientas interactivas y una sección de experiencia personal.

## ✨ Funcionalidades

- 🏠 **Página de Inicio** (`/`): Presentación principal de la aplicación.
- ➕ **Sumadora** (`/sumadora`): Calculadora para realizar sumas.
- 🔢 **Traductor de Números a Letras** (`/traductor`): Convierte números ingresados a su representación en texto (lógica en `src/utils/numeroALetras.js`).
- ✖️ **Tabla de Multiplicar** (`/tabla`): Genera tablas de multiplicar.
- 👤 **Experiencia Personal** (`/experiencia`): Sección informativa sobre la experiencia del autor.

## 🛠️ Tecnologías utilizadas

- **React** (Create React App)
- **React Router DOM** (`BrowserRouter`, `Routes`, `Route`)
- **Testing Library** (`@testing-library/react`)
- CSS3
- JavaScript (ES6+)

## 📁 Estructura del proyecto

```text
mi-app/
├── public/
│   ├── index.html
│   ├── favicon.ico
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── Menu.js
│   │   ├── PaginaInicial.js
│   │   ├── Sumadora.js
│   │   ├── TraductorNumeros.js
│   │   ├── TablaMultiplicar.js
│   │   └── ExperienciaPersonal.js
│   ├── utils/
│   │   └── numeroALetras.js
│   ├── App.js
│   ├── App.css
│   ├── App.test.js
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
🚀 Instalación y ejecución
Clona el repositorio:

bash
git clone https://github.com/elfhotel24/mi-app-react.git
Entra a la carpeta e instala las dependencias:

bash
cd mi-app-react
npm install
Inicia el servidor de desarrollo:

bash
npm start
La aplicación se abrirá en http://localhost:3000.

🧪 Pruebas
bash
npm test
📦 Compilación para producción
bash
npm run build
👤 Autor
GitHub: @elfhotel24
