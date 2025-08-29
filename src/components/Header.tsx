export function Header() {
  return (
    <header className="w-full h-16 bg-gradient-to-r from-sky-800 to-sky-600 shadow-lg px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="text-2xl font-bold text-white tracking-tight">EventHub</div>
      </div>
      <div className="text-white text-sm">
        <span className="opacity-75">Bem vindo, Admin</span>
      </div>
    </header>
  );
}
