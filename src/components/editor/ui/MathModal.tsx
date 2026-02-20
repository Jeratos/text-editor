import { useEditorStore } from "@/store/useEditorStore";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { useEffect, useState } from "react";
import { INSERT_MATH_COMMAND } from "../plugins/MathPlugin";
import { X } from "lucide-react";
import { $getNodeByKey } from "lexical";
import { $isMathNode } from "../nodes/MathNode";

export default function MathModal() {
  const [editor] = useLexicalComposerContext();
  const { isMathModalOpen, setMathModalOpen, editingMathNodeKey } = useEditorStore();
  const [equation, setEquation] = useState("");
  const [inline, setInline] = useState(true);

  useEffect(() => {
    if (editingMathNodeKey) {
      editor.getEditorState().read(() => {
        const node = $getNodeByKey(editingMathNodeKey);
        if ($isMathNode(node)) {
          setEquation(node.getEquation());
          setInline(node.__inline); // Accessing internal property, or I should expose a getter
        }
      });
    } else {
      setEquation("");
      setInline(true);
    }
  }, [editingMathNodeKey, editor, isMathModalOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingMathNodeKey) {
      editor.update(() => {
        const node = $getNodeByKey(editingMathNodeKey);
        if ($isMathNode(node)) {
          node.setEquation(equation);
          node.setInline(inline);
        }
      });
    } else {
      editor.dispatchCommand(INSERT_MATH_COMMAND, { equation, inline });
    }
    setMathModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 relative">
        <button
          onClick={() => setMathModalOpen(false)}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <X size={20} />
        </button>
        <h2 className="text-xl font-semibold mb-4">
          {editingMathNodeKey ? "Edit Math Equation" : "Insert Math Equation"}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              LaTeX Equation
            </label>
            <textarea
              value={equation}
              onChange={(e) => setEquation(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
              placeholder="e.g. E = mc^2"
              autoFocus
            />
          </div>
          {!editingMathNodeKey && (
            <div className="mb-6">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={inline}
                  onChange={(e) => setInline(e.target.checked)}
                  className="rounded text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">Inline equation</span>
              </label>
            </div>
          )}
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => setMathModalOpen(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!equation.trim()}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {editingMathNodeKey ? "Update" : "Insert"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
