import { useState, useCallback } from 'react'

export const useHistory = (maxHistory = 5) => {
    const [history, setHistory] = useState([])
    const [historyIndex, setHistoryIndex] = useState(-1)

    const saveState = useCallback((canvas) => {
        if (!canvas) return

        const imageData = canvas.toDataURL()
        setHistory(prev => {
            const newHistory = [...prev.slice(0, historyIndex + 1), imageData]
            return newHistory.length > maxHistory ? newHistory.slice(-maxHistory) : newHistory
        })
        setHistoryIndex(prev => Math.min(prev + 1, maxHistory - 1))
    }, [historyIndex, maxHistory])

    const navigateHistory = useCallback((direction, canvas) => {
        const newIndex = historyIndex + direction
        if (newIndex < 0 || newIndex >= history.length) return

        const state = history[newIndex]
        const ctx = canvas.getContext('2d')
        const img = new Image()

        img.onload = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            ctx.drawImage(img, 0, 0)
        }
        img.src = state
        setHistoryIndex(newIndex)
    }, [history, historyIndex])

    return {
        history,
        historyIndex,
        saveState,
        undo: (canvas) => navigateHistory(-1, canvas),
        redo: (canvas) => navigateHistory(1, canvas),
        canUndo: historyIndex > 0,
        canRedo: historyIndex < history.length - 1,
        resetHistory: () => { setHistory([]); setHistoryIndex(-1) }
    }
}
