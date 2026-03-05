import { Route, Routes } from "react-router";
import { ROUTES } from "./componentes/routes";

function App() {
  return (
    <>
      <Routes>
        {ROUTES.map((route) => (
          <Route path={route.route} element={route.component} />
        ))}
      </Routes>
    </>
  );
}

export default App;
