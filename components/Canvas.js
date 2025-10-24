'use client'
import { forwardRef, useEffect, useState } from 'react'
import { useCanvasOperations } from '../hooks/useCanvasOperations'
import CropOverlay from './CropOverlay'

const Canvas = forwardRef(({ image, activeTool, brushSize, brushColor, onCoordinatesChange, onStateChange, onTextClick, onCropSelection }, ref) => {
    const [isDrawing, setIsDrawing] = useState(false)
    const [cropStart, setCropStart] = useState(null)
    const [cropEnd, setCropEnd] = useState(null)
    const [isCropping, setIsCropping] = useState(false)
    const { drawImageToCanvas } = useCanvasOperations()

    useEffect(() => {
        if (image && ref.current) drawImageToCanvas(ref.current, image)
    }, [image, ref, drawImageToCanvas])

    const getMousePos = (e) => {
        const canvas = ref.current
        const rect = canvas.getBoundingClientRect()
        return {
            x: (e.clientX - rect.left) * (canvas.width / rect.width),
            y: (e.clientY - rect.top) * (canvas.height / rect.height)
        }
    }

    const handleMouseMove = (e) => {
        const pos = getMousePos(e)
        onCoordinatesChange(pos)

        if (isDrawing && activeTool === 'draw') {
            const ctx = ref.current.getContext('2d')
            Object.assign(ctx, { lineWidth: brushSize, strokeStyle: brushColor, lineCap: 'round', lineJoin: 'round' })
            ctx.lineTo(pos.x, pos.y)
            ctx.stroke()
            ctx.beginPath()
            ctx.moveTo(pos.x, pos.y)
        } else if (isCropping && activeTool === 'crop') {
            setCropEnd(pos)
        }
    }

    const handleMouseDown = (e) => {
        const pos = getMousePos(e)
        const actions = {
            draw: () => {
                setIsDrawing(true)
                const ctx = ref.current.getContext('2d')
                Object.assign(ctx, { lineWidth: brushSize, strokeStyle: brushColor, lineCap: 'round', lineJoin: 'round' })
                ctx.beginPath()
                ctx.moveTo(pos.x, pos.y)
            },
            text: () => onTextClick(pos),
            crop: () => {
                setIsCropping(true)
                setCropStart(pos)
                setCropEnd(pos)
            }
        }
        actions[activeTool]?.()
    }

    const handleMouseUp = () => {
        if (isDrawing) {
            setIsDrawing(false)
            onStateChange()
        } else if (isCropping) {
            setIsCropping(false)
            if (cropStart && cropEnd) {
                onCropSelection?.({
                    sx: Math.min(cropStart.x, cropEnd.x),
                    sy: Math.min(cropStart.y, cropEnd.y),
                    sWidth: Math.abs(cropEnd.x - cropStart.x),
                    sHeight: Math.abs(cropEnd.y - cropStart.y)
                })
            }
        }
    }

    const getCursor = () => ({ draw: 'crosshair', text: 'text', crop: 'crosshair', rotate: 'grab' }[activeTool] || 'default')

    return (
        <div className="border-2 border-dashed border-gray-300 rounded-lg overflow-hidden bg-white">
            <canvas
                ref={ref}
                width={800}
                height={600}
                className="max-w-full h-auto"
                style={{ cursor: getCursor() }}
                onMouseMove={handleMouseMove}
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
                onMouseLeave={() => { setIsDrawing(false); setIsCropping(false) }}
            />
            <CropOverlay
                canvasRef={ref}
                image={image}
                cropStart={cropStart}
                cropEnd={cropEnd}
                drawImageToCanvas={drawImageToCanvas}
            />
        </div>
    )
})

Canvas.displayName = 'Canvas'
export default Canvas
