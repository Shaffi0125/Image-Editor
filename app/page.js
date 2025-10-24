import ImageEditor from '@/components/ImageEditor'

export default function Home() {
    return (
        <main className="container mx-auto px-4 py-6">
            <div className="text-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    Image Editor
                </h1>
                <p className="text-gray-600">
                    Upload, edit, and transform your images with professional tools
                </p>
            </div>
            <ImageEditor />
        </main>
    )
}
