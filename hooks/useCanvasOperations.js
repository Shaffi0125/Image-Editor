import { useCallback } from 'react'

export const useCanvasOperations = () => {
    const drawImageToCanvas = useCallback((canvas, img) => {
        if (!canvas || !img) return

        const ctx = canvas.getContext('2d')
        const canvasAspect = canvas.width / canvas.height
        const imageAspect = img.width / img.height

        const [drawWidth, drawHeight, offsetX, offsetY] = imageAspect > canvasAspect
            ? [canvas.width, canvas.width / imageAspect, 0, (canvas.height - canvas.width / imageAspect) / 2]
            : [canvas.height * imageAspect, canvas.height, (canvas.width - canvas.height * imageAspect) / 2, 0]

        ctx.clearRect(0, 0, canvas.width, canvas.height)
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight)
    }, [])

    const createImageFromCanvas = useCallback((canvas, sx, sy, sWidth, sHeight) => {
        return new Promise((resolve, reject) => {
            const tempCanvas = document.createElement('canvas')
            const tempCtx = tempCanvas.getContext('2d')
            tempCanvas.width = sWidth
            tempCanvas.height = sHeight
            tempCtx.drawImage(canvas, sx, sy, sWidth, sHeight, 0, 0, sWidth, sHeight)

            const newImg = new Image()
            newImg.onload = () => resolve(newImg)
            newImg.onerror = reject
            newImg.src = tempCanvas.toDataURL('image/png')
        })
    }, [])

    return { drawImageToCanvas, createImageFromCanvas }
}
