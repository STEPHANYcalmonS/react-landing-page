import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Sobre from "./components/Sobre/Sobre";
import Funcionalidade from "./components/Funcionalidades/Funcionalidade";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Sobre />
      <Funcionalidade/>
    </>
  );
}

export default App;
