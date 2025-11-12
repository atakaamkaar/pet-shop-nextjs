import Header from "./components/Header";
import MegaMenu from "./components/MegaMenu";
import HeroSection from "./components/HeroSection";
import Products from "./components/Products";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      {/* <MegaMenu /> */}
      <HeroSection />
      <Products />
      <Footer />
    </main>
  );
}
