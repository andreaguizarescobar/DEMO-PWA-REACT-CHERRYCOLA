import { MyApp } from "./MyApp";
import { HashRouter } from "react-router-dom"; // <--- Nuevo import agregado

function App() {
  return (
    <HashRouter> {/* <--- Componente HashRouter envolviendo MyApp */}
      <MyApp />
    </HashRouter>
  );
}

export default App;
