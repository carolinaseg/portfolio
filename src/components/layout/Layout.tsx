import Footer from "./Footer";
import Navbar from "./Navbar";

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-bg text-white">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
export default Layout