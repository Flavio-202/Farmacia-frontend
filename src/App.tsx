import Footer from "./components/footer/Footer"
import Navbar from "./components/navbar/Navbar"
import Home from "./pages/home/Home"
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ListarCategorias from "./components/categoria/listarcategoria/ListarCategorias"
import FormCategoria from "./components/categoria/formcategoria/FormCategoria"
import DeletarCategoria from "./components/categoria/deletarcategoria/DeletarCategoria"


function App() {
  return (
    <>
        <BrowserRouter>
          <Navbar />
          <div className="min-h-[80vh]">

            <Routes>
              <Route path="/" element={<Home />} />

              <Route path="/categorias" element={<ListarCategorias />} />

              <Route path="/categorias/cadastrar" element={<FormCategoria />} />

              <Route path="/categorias/editar/:id" element={<FormCategoria />} />

              <Route path="/categorias/deletar/:id" element={<DeletarCategoria />} />
            </Routes>

          </div>
          <Footer />
        </BrowserRouter>
    </>
  )
}

export default App
