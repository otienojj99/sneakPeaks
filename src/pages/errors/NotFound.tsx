// src/pages/errors/NotFound.tsx
export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F3EE] p-6">
      <div className="text-center max-w-md">
        <h1 className="text-8xl font-bold text-[#CFFF04] mb-2">404</h1>
        <p className="text-lg text-[#8B8681] mb-8">
          The page you're looking for doesn't exist.
        </p>
        <a
          href="/"
          className="inline-block px-6 py-3 bg-[#14151A] text-[#F5F3EE] font-semibold rounded-full"
        >
          Return to Store
        </a>
      </div>
    </div>
  );
}
