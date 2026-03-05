import { Link } from "react-router";
import { ROUTES } from "./routes";

const VolverBtn = () => {
  const homeRoute = ROUTES.find((route) => route.label === "home");
  return (
    <Link className="absolute top-5 left-5" to={homeRoute?.route || "/"}>
      {" "}
      {"<"} Volver al inicio
    </Link>
  );
};

export default VolverBtn;
