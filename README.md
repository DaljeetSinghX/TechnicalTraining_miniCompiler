# Mini Compiler & Web Playground 

A comprehensive demonstration of a compiler's lifecycle, featuring a custom-built C++ compiler core integrated with a modern React-based web interface. This project showcases the fundamental stages of compilation, from lexical analysis to binary machine code generation and execution.

## 🚀 Overview

This project consists of two main components:
1.  **Compiler Core (C++)**: An educational compiler that processes a simple source language, providing detailed insights into each compilation step.
2.  **Web Interface (React & Node.js)**: A premium "Playground" style web application where users can write code, compile it in real-time, and view the multi-stage output.

---

## 🛠️ Compiler Features

The C++ core (`mini_compiler.cpp`) implements several key phases of compilers:

-   **Lexical Analysis**: Tokenizes source code into meaningful units (Numbers, Identifiers, Keywords, Operators).
-   **Syntax Analysis**: Parses tokens into an **Abstract Syntax Tree (AST)** to validate structure.
-   **Intermediate Code (TAC)**: Generates **Three-Address Code (TAC)**, a simplified version of the logic used for optimization.
-   **Binary Translation**: Converts instructions into a mock **Binary Machine Code** format (8-bit representation).
-   **Interpreter/Execution**: Executes the code and provides final output.

### Supported Language Features
-   Variable assignment (e.g., `x = 10;`)
-   Arithmetic operations (`+`, `-`, `*`, `/`)
-   Expression grouping with parentheses `()`
-   Print statements (`print x + 5;`)

---

## 💻 Tech Stack

### Frontend
-   **React 18** (Vite-powered)
-   **Vanilla CSS** (with glassmorphism and premium aesthetics)
-   **Lucide React** for iconography

### Backend
-   **Node.js & Express**: Acts as a bridge between the web UI and the C++ executable.
-   **Child Process**: Used to execute the compiled core efficiently.

### Compiler
-   **C++ 17+**
-   Standard Libraries (`iostream`, `vector`, `map`, `bitset`, `memory`)

---

## 📁 Project Structure

```text
technical_training_project/
├── mini_compiler.cpp       # Source code for the compiler core
├── mini_compiler.exe       # Compiled executable
├── README.md               # You are here
└── mini-compiler-web/      # Full-stack web application
    ├── server/             # Node.js Express server
    │   └── server.js       # Execution bridge API
    ├── src/                # React frontend source
    │   ├── components/     # UI Components (Editor, Output, etc.)
    │   └── App.jsx         # Main application logic
    └── vite.config.js      # Build configuration
```

---

## ⚙️ Setup & Installation

### 1. Compile the C++ Core
Ensure you have a C++ compiler (`g++` or `clang`) installed.
```bash
g++ mini_compiler.cpp -o mini_compiler.exe
```

### 2. Setup the Backend
Navigate to the web directory and install dependencies.
```bash
cd mini-compiler-web
npm install
```

Start the server:
```bash
node server/server.js
```
The backend will run on `http://localhost:3001`.

### 3. Setup the Frontend
In a new terminal, start the Vite development server:
```bash
npm run dev
```
The frontend will typicaly run on `http://localhost:5173`.

---

## 📖 Usage Example

Input the following code into the web editor:

```cpp
a = 10;
b = 20;
c = (a + b) * 2;
print c;
```

**Compilation Output Stages:**
1.  **Lexer**: Shows tokens like `IDENTIFIER (a)`, `ASSIGN (=)`, `NUMBER (10)`.
2.  **Parser**: Displays the AST hierarchy.
3.  **TAC**: `t0 = a + b`, `t1 = t0 * 2`, `c = t1`.
4.  **Binary**: `0001_01100011 1100 0010_00001010 ...`
5.  **Output**: `Output: 60`

---

## 🎨 Aesthetics
The web interface is designed with a **premium dark theme**, featuring:
-   VS-Code style code editor with line numbers.
-   Animated transitions between compilation stages.
-   Responsive layout for various screen sizes.
-   Real-time execution feedback.

---
*Created for technical training and architectural demonstration.*
