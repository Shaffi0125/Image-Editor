'use client'
import { useRef, useState, useEffect } from 'react'
import Canvas from './Canvas'
import Tools from './Tools'
import TextInput from './TextInput'
import CropActions from './CropActions'
import { useHistory } from '../hooks/useHistory'
import { useCanvasOperations } from '../hooks/useCanvasOperations'

export default function ImageEditor() {
    const canvasRef = useRef(null)
    const [image, setImage] = useState(null)
    const [activeTool, setActiveTool] = useState('upload')
    const [coordinates, setCoordinates] = useState({ x: 0, y: 0 })
    const [brushSize, setBrushSize] = useState(5)
    const [brushColor, setBrushColor] = useState('#000000')
    const [showTextInput, setShowTextInput] = useState(false)
    const [textInput, setTextInput] = useState('')
    const [textPosition, setTextPosition] = useState({ x: 0, y: 0 })
    const [cropData, setCropData] = useState(null)

    const { saveState, undo, redo, canUndo, canRedo, resetHistory } = useHistory()
    const { drawImageToCanvas, createImageFromCanvas } = useCanvasOperations()

    const cropAndDrawImage = async () => {
        if (!cropData || !image) return

        const canvas = canvasRef.current
        const { sx, sy, sWidth, sHeight } = cropData

        if (sWidth <= 0 || sHeight <= 0) {
            setCropData(null)
            return
        }

        try {
            const newImg = await createImageFromCanvas(canvas, sx, sy, sWidth, sHeight)
            canvas.width = 800
            canvas.height = 600
            drawImageToCanvas(canvas, newImg)
            setImage(newImg)
            setCropData(null)
            setActiveTool('draw')
            setTimeout(() => saveState(canvas), 100)
        } catch (error) {
            setCropData(null)
        }
    }

    const handleFileUpload = (file) => {
        if (file && ['image/jpeg', 'image/png'].includes(file.type)) {
            const reader = new FileReader()
            reader.onload = (event) => {
                const img = new Image()
                img.onload = () => {
                    setImage(img)
                    setTimeout(() => saveState(canvasRef.current), 100)
                }
                img.src = event.target.result
            }
            reader.readAsDataURL(file)
        }
    }

    const rotateImage = () => {
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)

        ctx.clearRect(0, 0, canvas.width, canvas.height)
        ctx.save()
        ctx.translate(canvas.width / 2, canvas.height / 2)
        ctx.rotate(Math.PI / 2)

        const tempCanvas = document.createElement('canvas')
        Object.assign(tempCanvas, { width: canvas.width, height: canvas.height })
        tempCanvas.getContext('2d').putImageData(imageData, 0, 0)

        ctx.drawImage(tempCanvas, -canvas.width / 2, -canvas.height / 2)
        ctx.restore()
        saveState(canvas)
    }

    const addText = () => {
        if (textInput.trim()) {
            const ctx = canvasRef.current.getContext('2d')
            Object.assign(ctx, { font: '24px Arial', fillStyle: brushColor })
            ctx.fillText(textInput, textPosition.x, textPosition.y)
            setTextInput('')
            setShowTextInput(false)
            saveState(canvasRef.current)
        }
    }

    const exportImage = () => {
        const canvas = canvasRef.current
        const link = document.createElement('a')
        Object.assign(link, {
            download: `edited-image-${Date.now()}.png`,
            href: canvas.toDataURL('image/png')
        })
        link.click()
    }

    const clearCanvas = () => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        Object.assign(canvas, { width: 1200, height: 800 })

        setImage(null)
        setActiveTool('upload')
        resetHistory()
        setShowTextInput(false)
        setTextInput('')
        setCropData(null)
    }

    useEffect(() => {
        const handleKeyPress = (e) => {
            if (e.ctrlKey) {
                if (e.key === 'z') { e.preventDefault(); undo(canvasRef.current) }
                if (e.key === 'y') { e.preventDefault(); redo(canvasRef.current) }
            }
        }
        window.addEventListener('keydown', handleKeyPress)
        return () => window.removeEventListener('keydown', handleKeyPress)
    }, [undo, redo])

    return (
        <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
            <Tools
                activeTool={activeTool}
                onToolChange={setActiveTool}
                onFileUpload={handleFileUpload}
                onRotate={rotateImage}
                onUndo={() => undo(canvasRef.current)}
                onRedo={() => redo(canvasRef.current)}
                onExport={exportImage}
                onClear={clearCanvas}
                canUndo={canUndo}
                canRedo={canRedo}
                hasImage={!!image}
                brushSize={brushSize}
                setBrushSize={setBrushSize}
                brushColor={brushColor}
                setBrushColor={setBrushColor}
            />

            <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                    <div className="text-sm text-gray-600">
                        Coordinates: <span className="font-mono">({coordinates.x.toFixed(0)}, {coordinates.y.toFixed(0)})</span>
                    </div>
                    <div className="text-sm text-gray-600">
                        Tool: <span className="capitalize font-medium">{activeTool}</span>
                    </div>
                </div>

                <Canvas
                    ref={canvasRef}
                    image={image}
                    activeTool={activeTool}
                    brushSize={brushSize}
                    brushColor={brushColor}
                    onCoordinatesChange={setCoordinates}
                    onStateChange={() => saveState(canvasRef.current)}
                    onTextClick={(pos) => { setTextPosition(pos); setShowTextInput(true) }}
                    onCropSelection={setCropData}
                />

                {!image && (
                    <div className="text-center py-20 text-gray-500">
                        <p className="text-xl mb-2">Click <b>Upload</b> to start editing</p>
                        <p>Supports JPG and PNG files</p>
                    </div>
                )}

                <CropActions
                    cropData={cropData}
                    onApply={cropAndDrawImage}
                    onCancel={() => setCropData(null)}
                />
            </div>

            <TextInput
                show={showTextInput}
                textInput={textInput}
                setTextInput={setTextInput}
                brushColor={brushColor}
                setBrushColor={setBrushColor}
                onAdd={addText}
                onCancel={() => setShowTextInput(false)}
            />
        </div>
    )
}
