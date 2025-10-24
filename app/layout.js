import './globals.css'

export const metadata = {
  title: 'Image Editor - Canvas App',
  description: 'Image editor with Canvas API',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">
        {children}
      </body>
    </html>
  )
}
