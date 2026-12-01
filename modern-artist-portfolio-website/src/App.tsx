import { useRoute } from "./hooks";
import { Ambient } from "./components/Ambient";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Catalog } from "./pages/Catalog";
import { PaintingPage } from "./pages/PaintingPage";
import { About } from "./pages/About";
import { Delivery } from "./pages/Delivery";
import { Contacts } from "./pages/Contacts";

export default function App() {
  const route = useRoute();
  const key = route.name === "painting" ? `painting-${route.id}` : route.name;

  return (
    <div className="relative min-h-screen">
      <Ambient />
      <Navbar route={route} />
      <main key={key} className="animate-page relative z-10">
        {route.name === "home" && <Home />}
        {route.name === "catalog" && <Catalog />}
        {route.name === "painting" && <PaintingPage id={route.id} />}
        {route.name === "about" && <About />}
        {route.name === "delivery" && <Delivery />}
        {route.name === "contacts" && <Contacts />}
      </main>
      <Footer />
    </div>
  );
}
