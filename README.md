# 🍔 Recipe Finder — Frontend (Client)

An AI-powered Recipe Finder platform...

## 🚀 Live Demo
Check out the live website: [Recipe Finder Client](https://recipe-finder-client-sand.vercel.app/)

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```


# 🍔 Recipe Finder — Frontend (Client)

An AI-powered Recipe Finder platform that helps users discover popular food recipes from around the world, explore YouTube cooking videos, and order food from nearby restaurants.

## 🚀 Live Demo
Check out the live website: [Recipe Finder Client](https://recipe-finder-client-sand.vercel.app/)

## 🛠️ Tech Stack
- **Framework:** React.js (Vite)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Routing/State:** React Context API
- **API Calls:** Axios

## ✨ Features
- **Global Discovery:** Explore cuisines from India, Italy, Japan, etc.
- **Smart AI Assistant:** ChefMate AI powered by Google Gemini.
- **YouTube Integration:** Watch cooking tutorials directly.
- **Marketplace:** Order food, manage cart, and checkout.
- **Multi-Role Dashboards:** Admin panel for approvals, Seller dashboard for menu management.

## 💻 How to Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/SagarKumarSingh0/recipe-finder-client.git
   cd recipe-finder-client
2. **Install dependencies:**

bash
npm install
3. **Environment Variables:**
Create a .env file in the root folder and add:

env
VITE_API_URL=http://localhost:5000
(Note: Change this to your deployed backend URL if needed).

4. **Run the development server:**

bash
npm run dev
5. **Build for production:**

bash
npm run build
**🤝 Contributing**
This project is closed-source for now, but if you are interested in this project or want to collaborate, please send a request by opening an issue or contacting the owner.
