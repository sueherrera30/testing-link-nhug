function App() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-4 font-sans selection:bg-pastel-pink selection:text-slate-900">
      <div className="max-w-2xl w-full mx-auto flex flex-col items-center justify-center space-y-10 bg-white/60 backdrop-blur-xl px-6 py-14 md:px-12 md:py-16 rounded-[3rem] shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-white/80">
        
        {/* Título y Subtítulo */}
        <div className="text-center space-y-3">
          <h1 className="text-6xl md:text-7xl font-serif font-black text-slate-800 tracking-tight">
            NubeHug
          </h1>
          <p className="text-sm md:text-base font-semibold text-slate-500 uppercase tracking-[0.2em]">
            Asesoría Amorosa para tu Showroom
          </p>
        </div>

        {/* Icono de Nubecita Flotante */}
        <div className="animate-float py-4">
          <div className="text-[140px] leading-none drop-shadow-2xl opacity-95">
            ☁️
          </div>
        </div>

        {/* Mensaje Central */}
        <div className="text-center max-w-lg bg-lavender/30 p-8 rounded-3xl border border-lavender/50 shadow-sm">
          <h2 className="text-3xl md:text-4xl font-serif text-slate-700 leading-snug">
            ¡Hi! I'm testing nubehug app linking! <span className="inline-block ml-1 animate-pulse">✨</span>
          </h2>
        </div>

        {/* Botón de Llamado a la Acción */}
        <button className="group mt-6 px-10 py-4 bg-pastel-pink hover:bg-pastel-pink-hover text-slate-900 font-bold text-lg rounded-full transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-1 active:translate-y-0 flex items-center gap-3">
          Empezar mi Asesoría
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-5 w-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>

      </div>
    </div>
  )
}

export default App
