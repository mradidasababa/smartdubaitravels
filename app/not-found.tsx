export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#07192d] text-white">
      <h1 className="text-7xl font-black text-yellow-400">404</h1>
      <h2 className="mt-4 text-3xl font-bold">Page Not Found</h2>
      <a
        href="/"
        className="mt-8 rounded-full bg-yellow-400 px-8 py-4 font-bold text-[#07192d]"
      >
        Back to Home
      </a>
    </main>
  );
}