# Hierarchical Graph Analyzer

This is a full-stack application built to process hierarchical node relationships, detect trees and cycles, and present structured insights through a REST API and a modern web frontend.

## Project Structure
- `/api`: Node.js Express backend
- `/web`: React + Vite frontend

## Architecture
- **Backend**: Implements a custom graph processing engine in `GraphProcessor`. It parses strings, constructs an adjacency list, groups components via Union-Find, identifies roots, detects cycles via DFS with a recursion stack, and builds nested JSON trees recursively.
- **Frontend**: A sleek single-page React application using pure custom CSS (variables, grids, flexbox) to render deeply nested graphs, metadata, and validation errors.

## Quick Start

### 1. Start the Backend API
```bash
cd api
npm install
npm start
```
The API will run on `http://localhost:3000`.

### 2. Start the Frontend App
Open a new terminal window:
```bash
cd web
npm install
npm run dev
```
Navigate to the local URL provided by Vite (usually `http://localhost:5173`).

## Example Payload
The frontend sends an array of strings to `POST /bfhl` in this shape:
```json
{
  "data": [
    "A->B", "A->C", "B->D", "C->E", "E->F",
    "X->Y", "Y->Z", "Z->X",
    "P->Q", "Q->R",
    "G->H", "G->H", "G->I",
    "hello", "1->2", "A->"
  ]
}
```

The response is a JSON object with user identity, parsed hierarchies, and a summary block.
