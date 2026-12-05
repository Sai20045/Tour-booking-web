function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-sand-100 p-6">
      <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow-soft">
        <h1 className="text-4xl font-semibold text-forest-700">Wanderly</h1>
        <p className="mt-3 text-muted">
          Tailwind and the design system are working.
        </p>
        <button className="mt-6 rounded-full bg-forest-600 px-6 py-3 font-medium text-white transition hover:bg-forest-700">
          Book Now
        </button>
      </div>
    </main>
  )
}

export default App
