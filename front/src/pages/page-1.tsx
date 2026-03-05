import { useEffect, useState } from "react";
import Navbar from "../componentes/navbar";
import type { Producto } from "../interfaces/productos";

const Page1 = () => {
  const SCHEMA = {
    id: "",
    name: "",
    precio: 0,
  };
  const [cargando, setCargando] = useState(false);

  const [error, setError] = useState(null);

  const [productos, setProductos] = useState<Producto[]>([]);

  const [newProducto, setNewProducto] = useState<Producto>(SCHEMA);
  const [enviando, setEnviando] = useState(false);

  const fetchProductos = async () => {
    try {
      setCargando(true);

      const respuesta = await fetch("http://localhost:3000/productos");

      if (!respuesta.ok) {
        throw new Error("Error al traer los productos");
      }

      const resultado = await respuesta.json();

      setProductos(resultado);
    } catch (error: any) {
      setError(error.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    fetchProductos();
  }, []);

  const handleChange = (e: any) => {
    setNewProducto({ ...newProducto, [e.target.name]: e.target.value });
  };

  const enviarDatos = async (e: any) => {
    e.preventDefault();
    try {
      setEnviando(true);

      const respuesta = await fetch("http://localhost:3000/productos", {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify({
          name: newProducto.name,
          precio: Number(newProducto.precio),
        }),
      });

      if (!respuesta.ok) {
        throw new Error("Error al guardar el producto");
      }

      fetchProductos();

      setNewProducto(SCHEMA);
    } catch (error: any) {
      setError(error.message);
    } finally {
      setEnviando(false);
    }
  };

  if (cargando) {
    return (
      <div className="flex items-center justify-center">
        <div className="text-5xl text-yellow-500">Cargando</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center">
        <div className="text-5xl text-red-500"> Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center mt-20">
      <Navbar />

      <form
        onSubmit={enviarDatos}
        className=" mb-20 flex flex-col w-100 gap-5 items-center"
      >
        <input
          name="name"
          type="text"
          value={newProducto.name}
          onChange={handleChange}
          placeholder="escriba el nombre del producto"
          className="w-65 border p-2 rounded"
        />
        <input
          name="precio"
          type="number"
          value={newProducto.precio}
          onChange={handleChange}
          placeholder="escriba el precio del producto"
          className="w-65 border p-2 rounded"
        />

        <button className="bg-neutral-700 p-2 rounded-2xl w-40 text-white">
          {enviando ? "Guardando" : "Guardar"}
        </button>
      </form>

      <div className="grid grid-cols-6 gap-5 ">
        {productos.map((producto) => (
          <div
            key={producto.id}
            className="bg-neutral-500 rounded-xl p-2 text-white"
          >
            <div>{producto.name}</div>

            <div>$ {producto.precio}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Page1;
