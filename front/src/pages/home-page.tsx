import Navbar from "../componentes/navbar";

const HomePage = () => {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center text-6xl">
      <Navbar />

      <div className="text-center">BIENVENIDO A LA HOMEPAGE</div>
    </div>
  );
};

export default HomePage;
