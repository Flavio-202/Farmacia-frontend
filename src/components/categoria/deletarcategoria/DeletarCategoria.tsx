import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { buscar, deletar } from "../../../services/Service";
import type Categoria from "../../models/Categoria";

function DeletarCategoria() {

    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();

    const [categoria, setCategoria] = useState<Categoria>({} as Categoria);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    async function buscarPorId(id: string) {
        try {
            await buscar(`/categorias/${id}`, setCategoria);
        } catch (error) {
            alert("Erro ao buscar categoria");
        }
    }

    useEffect(() => {
        if (id !== undefined) {
            buscarPorId(id);
        }
    }, [id]);

    async function deletarCategoria() {
        setIsLoading(true);
        try {
            await deletar(`/categorias/${id}`);
            alert('Categoria deletada com sucesso!');
            navigate("/categorias");
        } catch (error) {
            alert('Erro ao deletar categoria.');
        } finally {
            setIsLoading(false);
        }
    }

    function cancelar() {
        navigate("/categorias");
    }

    return (
        <div className='container w-1/3 mx-auto'>
            <h1 className='text-4xl text-center my-4'>Deletar Categoria</h1>
            <p className='text-center font-semibold mb-4'>
                Você tem certeza de que deseja deletar a categoria a seguir?
            </p>
            <div className='border flex flex-col rounded-2xl overflow-hidden justify-between'>
                <header 
                    className='py-2 px-6 bg-indigo-600 text-white font-bold text-2xl'>
                    Categoria
                </header>
                <p className='p-8 text-3xl bg-slate-200 h-full'>{categoria.descricao}</p>
                <div className="flex gap-4">
                    <button 
                        className='text-white bg-red-500 hover:bg-red-700 w-full py-2 rounded'
                        onClick={cancelar}>
                        Não
                    </button>
                    
                    <button 
                        className='w-full text-white bg-indigo-600 hover:bg-indigo-800 py-2 rounded'
                        onClick={deletarCategoria}
                        disabled={isLoading}
                    >
                        {isLoading ? 'Deletando...' : 'Sim'}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default DeletarCategoria;




