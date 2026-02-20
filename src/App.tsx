import Editor from "./components/editor/Editor";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Rich Text Editor</h1>
            <p className="text-gray-600 mt-1">
              Built with Lexical, React, and Tailwind CSS
            </p>
          </div>
        </header>

        <main className="h-[calc(100vh-12rem)]">
          <Editor />
        </main>

        <footer className="text-center text-sm text-gray-500">
          <p>
            Supports: Rich Text • Tables • Math (LaTeX) • Local Persistence
          </p>
        </footer>
      </div>
    </div>
  );
}
