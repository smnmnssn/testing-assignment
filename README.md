# Todo App

## Description
This is a simple Todo application built with **React**, **TypeScript**, and **Vite**.  
The app allows the user to create, list, and delete todos. Todos are saved in **localStorage**, so they persist even after reloading the page.  
The application is tested using **Vitest** and **React Testing Library** with both unit and integration tests.

## Features
- Add new todos
- List todos
- Delete todos
- Persistence via localStorage
- Date and time displayed in the header
- Basic styling with CSS

## Installation & Setup
1. Clone the repository:
   git clone <repo-url>
   cd <project-folder>

2. Install dependencies:
   npm install

3. Run the development server:
   npm run dev

4. Build for production:
   npm run build

5. Preview the production build locally:
   npm run preview

## Testing
The project uses **Vitest** and **React Testing Library**.

- Run all tests:
  npm run test

- Run tests with coverage:
  npm run coverage

The coverage report is generated in the `/coverage` folder and can be opened via `index.html`.

## Project Structure
- `App.tsx` – Main component handling state, localStorage, and date/time
- `TodoForm.tsx` – Form for creating new todos
- `TodoList.tsx` – Component to display todos and delete buttons
- `App.css` – Basic styling
- Tests located in `*.test.tsx` files for each component + integration tests

## Requirements Fulfilled
- ✅ Functional web application with at least two components (`TodoForm`, `TodoList`)  
- ✅ Unit tests for components  
- ✅ Integration tests (props and component interaction)  
- ✅ Code coverage >80%   
- ✅ Git & GitHub used for version control  
- ✅ README.md included with setup instructions  
