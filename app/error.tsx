'use client'

export default function Error({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center max-w-md px-4">
        <div className="w-16 h-16 mx-auto mb-6 bg-red-100 rounded-full flex items-center justify-center">
          <span className="text-red-600 text-2xl font-bold">!</span>
        </div>
        <h2 className="text-2xl font-bold text-neutral-800 mb-2">
          Algo deu errado
        </h2>
        <p className="text-neutral-600 mb-6">
          Ocorreu um erro inesperado. Tente novamente ou entre em contato com o suporte.
        </p>
        <button
          onClick={reset}
          className="px-6 py-3 bg-brand-blue text-white font-semibold rounded-lg hover:bg-brand-blue-dark transition-colors"
        >
          Tentar novamente
        </button>
      </div>
    </div>
  )
}
