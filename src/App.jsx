import React, { useEffect, useState } from "react"; 
import "./App.css"; 
import Navbar from "./components/Navbar"; 


function App() {
  const [productos, setProductos] = useState([]); // Estado para guardar los productos cargados desde la API.
  const [searchTerm, setSearchTerm] = useState(""); // Estado para guardar el texto del buscador
  const [categoria, setCategoria] = useState("all");


  useEffect(() => { 
    const url = categoria === "all" 
    ? "https://fakestoreapi.com/products" 
    : `https://fakestoreapi.com/products/category/${categoria}`;
    fetch(url) // Llamada a la API FakeStore con la URL dinámica
      .then(res => res.json()) // Convertimos la respuesta en JSON
      .then(data => setProductos(data)) // Guardamos los productos en el estado
      .catch(error => console.error("Error cargando productos:", error)); // Capturamos errores si la API falla
  }, [categoria]); // Se ejecuta cada vez que cambia la categoría

  const productosFiltrados = productos.filter(producto => // Filtramos productos 
    producto.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} /> {/* Navbar con buscador controlado */}

      <ul className="menu-categorias">
        <li><button onClick={() => setCategoria("men's clothing")}>Hombres</button></li>
        <li><button onClick={() => setCategoria("women's clothing")}>Mujeres</button></li>
        <li><button onClick={() => setCategoria("jewelery")}>Accesorios</button></li>
        <li><button onClick={() => setCategoria("electronics")}>Ofertas</button></li>
        <li><button onClick={() => setCategoria("all")}>Todos</button></li>
      </ul>

      <section className="productos"> {/* Sección de productos */}
        {productosFiltrados.length > 0 ? ( // Si hay productos filtrados, los mostramos.
          productosFiltrados.map(producto => ( // Recorremos el array y renderizamos cada tarjeta.
            <article key={producto.id} className="tarjeta-producto">
              <img src={producto.image} alt={producto.title} /> {/* Imagen del producto */}
              <h3>{producto.title}</h3> {/* Nombre del producto */}
              <p className="precio">${producto.price}</p> {/* Precio */}
              <button className="btn-agregar">Agregar al carrito</button> {/* Botón */}
            </article>
          ))
        ) : (
          <p>No se encontraron productos</p> // Mensaje si no hay coincidencias.
        )}
      </section>

      <footer className="footer"> {/* Pie de página */}
        <p>&copy; 2026 Universidad. Todos los derechos reservados</p>
        <div className="redes-sociales">
          <a href="/" className="icono-social"><i className="fab fa-facebook"></i></a>
          <a href="/" className="icono-social"><i className="fab fa-twitter"></i></a>
          <a href="/" className="icono-social"><i className="fab fa-instagram"></i></a>
          <a href="/" className="icono-social"><i className="fab fa-youtube"></i></a>
        </div>
      </footer>
    </div>
  );
}

export default App; 
