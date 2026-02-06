'use client'

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="pt-BR">
      <body>
        <div className="min-h-screen flex items-center justify-center bg-white">
          <div className="text-center max-w-md px-4">
            <h2 className="text-2xl font-bold text-neutral-800 mb-2">
              Algo deu errado
            </h2>
            <p className="text-neutral-600 mb-6">
              Ocorreu um erro inesperado. Tente novamente.
            </p>
            <button
              onClick={reset}
              className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              Tentar novamente
            </button>
          </div>
        </div>
      </body>
    </html>
  )
}
