import React from "react"; // Importamos React para poder crear componentes.
import logo from "../assets/logo.png";  // Importamos el logo desde la carpeta assets.

// Componente Navbar: recibe dos props (searchTerm y setSearchTerm)
// - searchTerm: texto actual del buscador.
// - setSearchTerm: función que actualiza ese texto en el estado principal.

function Navbar({ searchTerm, setSearchTerm }) {
    return (
    <nav className="navbar"> {/* Barra de navegacion*/}
        <a href="/" className="logo-Tienda-Ropa">
        <img src={logo} alt="Logo de la tienda" />
        </a>
    <input
        type="text"
        placeholder="Buscar productos"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="buscador"
    />
        <label htmlFor="Carrito-Compra" className="cart-btn">
        <i className="fas fa-shopping-cart"></i>
        <span className="cart-count">0</span>
        </label>
    </nav>
    );
}

export default Navbar;

