export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 bg-brand-blue rounded-lg flex items-center justify-center animate-pulse">
          <span className="text-white font-bold text-xl">a</span>
        </div>
        <p className="text-sm text-neutral-500">Carregando...</p>
      </div>
    </div>
  )
}
