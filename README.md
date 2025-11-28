# Pokemon Explorer 🕵️‍♂️

A simple and fast Pokemon explorer, built entirely with **Vanilla JavaScript** without any complex frameworks or heavy libraries.

## 🌟 Project Idea
The goal was to build a fast and lightweight **Single Page Application (SPA)** to understand how things work "under the hood" without relying on React or Vue.

## 🛠️ Tech Stack
*   **Vanilla JavaScript**: All logic, components, and the router are built manually.
*   **Tailwind CSS**: For styling and aesthetics.
*   **Vite**: For a fast development and build experience.
*   **PokeAPI**: The source of our Pokemon data.

## 🏗️ Architecture (How it works)
Instead of writing everything in one file, I organized the code into modules:
*   **Components**: Every part of the UI (like the Card or Details) is a separate, independent function.
*   **Router**: I built a custom routing system to handle page navigation without reloading the page.
*   **Services**: API calls are separated into their own files to keep the code clean.

## 🚀 How to Run
If you want to try it out locally:

1.  Install dependencies (dev tools only):
    ```bash
    npm install
    ```

2.  Start the development server:
    ```bash
    npm run dev
    ```

3.  Build for production:
    ```bash
    npm run build
    ```
