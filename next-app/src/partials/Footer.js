import Logo from "@/components/Logo";

export default function Footer({ globals }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer bg-gray-900 py-8 text-center text-white">
      <div className="page-container">
        <div className="flex items-center justify-center gap-4">
          <Logo className="invert" />
        </div>

        <p className="mt-6 text-sm">
          &copy; {currentYear} Site Name All rights reserved.
        </p>
      </div>
    </footer>
  );
}
