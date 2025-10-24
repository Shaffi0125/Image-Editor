// components/CropOverlay.js
import { useEffect } from 'react'

export default function CropOverlay({
    canvasRef, image, cropStart, cropEnd, drawImageToCanvas
}) {
    useEffect(() => {
        if (!cropStart || !cropEnd || !canvasRef.current) return

        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')

        if (image) drawImageToCanvas(canvas, image)

        const x = Math.min(cropStart.x, cropEnd.x)
        const y = Math.min(cropStart.y, cropEnd.y)
        const width = Math.abs(cropEnd.x - cropStart.x)
        const height = Math.abs(cropEnd.y - cropStart.y)

        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.clearRect(x, y, width, height)

        if (image) drawImageToCanvas(canvas, image)

        ctx.strokeStyle = '#007bff'
        ctx.lineWidth = 2
        ctx.setLineDash([5, 5])
        ctx.strokeRect(x, y, width, height)
        ctx.setLineDash([])
    }, [cropStart, cropEnd, canvasRef, image, drawImageToCanvas])

    return null // This component only handles side effects
}
