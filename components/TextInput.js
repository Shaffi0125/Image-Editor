export default function TextInput({
    show, textInput, setTextInput, brushColor, setBrushColor, onAdd, onCancel
}) {
    if (!show) return null

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-xl max-w-md w-full mx-4">
                <h3 className="text-lg font-medium mb-4">Add Text</h3>
                <input
                    type="text"
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    placeholder="Enter your text..."
                    className="w-full p-3 border border-gray-300 rounded-lg mb-4"
                    autoFocus
                />
                <div className="flex items-center gap-3 mb-4">
                    <label className="text-sm font-medium">Color:</label>
                    <input
                        type="color"
                        value={brushColor}
                        onChange={(e) => setBrushColor(e.target.value)}
                        className="w-8 h-8 rounded border"
                    />
                </div>
                <div className="flex gap-3">
                    <button onClick={onAdd} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                        Add Text
                    </button>
                    <button onClick={onCancel} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    )
}
