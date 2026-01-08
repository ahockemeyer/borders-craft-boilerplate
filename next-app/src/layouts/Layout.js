import Footer from "@/partials/Footer";
import Header from "@/partials/Header";

export default function Layout({ children, globals }) {
  return (
    <div className="page-wrapper">
      <a href="#main" className="skip-link">
        Skip to main content
      </a>

      <Header globals={globals} />

      <main className="main" id="main">
        {children}
      </main>

      <Footer globals={globals} />
    </div>
  );
}
