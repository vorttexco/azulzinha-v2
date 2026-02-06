import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center max-w-md px-4">
        <div className="w-16 h-16 mx-auto mb-6 bg-brand-blue rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-2xl">a</span>
        </div>
        <h1 className="text-6xl font-bold text-neutral-800 mb-4">404</h1>
        <h2 className="text-xl font-semibold text-neutral-700 mb-2">
          Página não encontrada
        </h2>
        <p className="text-neutral-600 mb-8">
          A página que você procura não existe ou foi movida.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-brand-blue text-white font-semibold rounded-lg hover:bg-brand-blue-dark transition-colors"
        >
          Voltar ao início
        </Link>
      </div>
    </div>
  )
}
