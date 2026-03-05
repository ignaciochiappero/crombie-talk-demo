import { Link } from "react-router";
import { ROUTES } from "./routes";

const Navbar = () => {
  return (
    <div className="absolute top-0 text-lg flex w-screen justify-end gap-2 p-2 bg-neutral-500">
      {ROUTES.map((route) => (
        <Link
          to={route.route}
          className="bg-neutral-700 text-white p-2 rounded-2xl hover:bg-neutral-500 transition-all  flex gap-2 items-center justify-center"
        >
          <div>{route.icon}</div>
          <div>{route.label}</div>
        </Link>
      ))}
    </div>
  );
};

export default Navbar;
