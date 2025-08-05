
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

                <div className="flex container text-lg text-white">
                        Listar categorias
                        Cadastrar categorias
                </div>
            </div>
        </>
    )
}

export default Navbar
