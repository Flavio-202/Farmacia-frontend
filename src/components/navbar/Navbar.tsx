import { Link } from "react-router-dom"

function Navbar() {
    return (
        <>
            <div className='w-full flex justify-between py-4 bg-red-700'>
            
                <div className="container flex justify-between text-lg text-white font-bold px-12">
                    O que você precisa?
                    <div className='border-2 rounded'>
                      Aqui vai ter uma barra de pesquisa
                    </div> 
                </div>

                <div className="flex container text-white gap-4">
                    
                        <Link to='/categorias/cadastrar' className="text-1xl font-bold">Cadastrar categoria</Link>

                        <Link to='/categorias' className="text-1xl font-bold">Listar categorias</Link>

                        <Link to='/' className="text-1xl font-bold">Home</Link>

                </div>
            </div>
        </>
    )
}

export default Navbar
