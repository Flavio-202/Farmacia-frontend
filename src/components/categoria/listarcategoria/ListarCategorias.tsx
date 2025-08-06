import { useEffect, useState } from "react";
import { buscar } from "../../../services/Service";
import type Categoria from "../../models/Categoria";
import CardCategorias from "../cardcategoria/CardCategoria";

function ListarCategorias() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);

  async function buscarCategorias() {
    await buscar("/categorias", setCategorias);
  }

  useEffect(() => {
    buscarCategorias();
  }, []);

  return (
    <div className="flex justify-center w-full my-4">
      <div className="container flex flex-col">
        {categorias.length === 0 ? (
          <p className="text-center text-xl">Carregando categorias...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categorias.map((categoria) => (
              <CardCategorias key={categoria.id} categoria={categoria} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ListarCategorias;

