export default function CropActions({ cropData, onApply, onCancel }) {
    if (!cropData) return null

    return (
        <div className="mt-4 flex gap-2 justify-center">
            <button
                onClick={onApply}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
            >
                Apply Crop
            </button>
            <button
                onClick={onCancel}
                className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 font-medium"
            >
                Cancel
            </button>
        </div>
    )
}
