import Logo from "@/components/Logo";

export default function Header({ globals }) {
  return (
    <header className="header bg-white py-4 shadow-md">
      <div className="page-container">
        <div className="flex items-center justify-center gap-4">
          <Logo />
        </div>
      </div>
    </header>
  );
}
