'use client'
import { useRef } from 'react'

export default function Tools({
    activeTool,
    onToolChange,
    onFileUpload,
    onRotate,
    onUndo,
    onRedo,
    onExport,
    onClear,
    canUndo,
    canRedo,
    hasImage,
    brushSize,
    setBrushSize,
    brushColor,
    setBrushColor
}) {
    const fileInputRef = useRef(null)

    const handleFileChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            onFileUpload(file)
            onToolChange('draw')
        }
    }

    const handleUploadClick = () => {
        fileInputRef.current?.click()
    }

    const handleRotateClick = () => {
        onToolChange('rotate')
        onRotate()
    }

    return (
        <div className="border-b border-gray-200 p-4">
            <div className="flex flex-wrap items-center gap-3">
                {/* Hidden file input */}
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png"
                    onChange={handleFileChange}
                    className="hidden"
                />

                {/* Direct button elements instead of map */}
                <button
                    onClick={handleUploadClick}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTool === 'upload'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                        }`}
                >
                    Upload
                </button>

                <button
                    onClick={onClear}
                    disabled={!hasImage}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg font-medium transition-colors hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Clear
                </button>

                <button
                    onClick={handleRotateClick}
                    disabled={!hasImage}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTool === 'rotate'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                        } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                    Rotate
                </button>

                <button
                    onClick={() => onToolChange('crop')}
                    disabled={!hasImage}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTool === 'crop'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                        } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                    Crop
                </button>

                <button
                    onClick={() => onToolChange('draw')}
                    disabled={!hasImage}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTool === 'draw'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                        } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                    Draw
                </button>

                <button
                    onClick={() => onToolChange('text')}
                    disabled={!hasImage}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTool === 'text'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                        } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                    Text
                </button>

                {/* draw controls */}
                {activeTool === 'draw' && hasImage && (
                    <div className="flex items-center gap-3 ml-4 pl-4 border-l border-gray-300">
                        <div className="flex items-center gap-2">
                            <label className="text-sm font-medium">Size:</label>
                            <input
                                type="range"
                                min="1"
                                max="20"
                                value={brushSize}
                                onChange={(e) => setBrushSize(parseInt(e.target.value))}
                                className="w-20"
                            />
                            <span className="text-sm w-8">{brushSize}px</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <label className="text-sm font-medium">Color:</label>
                            <input
                                type="color"
                                value={brushColor}
                                onChange={(e) => setBrushColor(e.target.value)}
                                className="w-8 h-8 rounded border cursor-pointer"
                            />
                        </div>
                    </div>
                )}

                {/* Spacer */}
                <div className="flex-1" />

                {/* history control */}
                <div className="flex items-center gap-2">
                    <button
                        onClick={onUndo}
                        disabled={!canUndo}
                        className="px-3 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Undo (Ctrl+Z)"
                    >
                        ↶ Undo
                    </button>

                    <button
                        onClick={onRedo}
                        disabled={!canRedo}
                        className="px-3 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Redo (Ctrl+Y)"
                    >
                        ↷ Redo
                    </button>
                </div>

                {/* Export */}
                <button
                    onClick={onExport}
                    disabled={!hasImage}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    💾 Save PNG
                </button>
            </div>
        </div>
    )
}
