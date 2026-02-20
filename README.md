# Lexical Rich Text Editor

This is a React-based rich text editor built with Lexical, designed to be extensible and maintainable.

## Features

- **Rich Text Editing**: Supports bold, italic, underline, strikethrough, code, headings, lists, and quotes.
- **Tables**: Insert and edit tables with rows and columns.
- **Math Equations**: Insert and edit LaTeX math equations (inline or block) using KaTeX.
- **Local Persistence**: Automatically saves content to `localStorage` and restores it on reload.
- **State Management**: Uses `zustand` to manage UI state (modals) separately from the editor state.

## Architecture & Design Decisions

### Component Structure
The editor is composed of small, focused plugins and UI components:
- `Editor.tsx`: The main entry point that composes the Lexical instance.
- `plugins/`: Contains Lexical plugins that add functionality (e.g., `ToolbarPlugin`, `MathPlugin`, `AutoSavePlugin`).
- `ui/`: Contains UI components like modals and placeholders.
- `nodes/`: Custom Lexical nodes (e.g., `MathNode`).

### State Management
- **Editor State**: Managed by Lexical itself. This ensures a single source of truth for the document content.
- **UI State**: Managed by `zustand` (`useEditorStore`). This handles ephemeral UI state like modal visibility and the currently editing node, preventing unnecessary re-renders of the editor component.

### Extensibility
- **Plugins**: Functionality is added via plugins. To add a new feature, you create a new plugin and add it to the `LexicalComposer`.
- **Nodes**: Custom content types are defined as Nodes. `MathNode` is an example of a custom DecoratorNode that renders a React component.

### Persistence
- `AutoSavePlugin` listens for editor updates and saves the serialized state to `localStorage`.
- On mount, it restores the state if available.

### Styling
- **Tailwind CSS**: Used for all styling to keep the codebase consistent and avoid separate CSS files.
- **Theme**: A custom Lexical theme (`EditorTheme.ts`) maps Lexical classes to Tailwind utility classes.

## Tech Stack
- **React 19**
- **Lexical** (Editor framework)
- **Tailwind CSS** (Styling)
- **Zustand** (State management)
- **KaTeX** (Math rendering)
- **Lucide React** (Icons)
