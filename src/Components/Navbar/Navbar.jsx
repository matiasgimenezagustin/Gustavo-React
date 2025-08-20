import React from "react";
import "./Navbar.css";
import { Link, NavLink } from "react-router";
import Icons from "../../assets/Icons";
import WidgetCart from "../WidgetCart/WidgetCart";

const Navbar = () => {
    return (

        <header className="navbar-header">
            <nav className="navbar-nav">
                <NavLink to="/catalog" className="navbar-logo-link">
                    <Icons.FaStoreAlt className="navbar-logo-icon" />
                    <span className="navbar-logo-text">CompraFácil</span>
                </NavLink>
                <ul>
                    <li>
                        <NavLink to="/catalog">
                            All
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/category/tech">
                            Tech
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/category/fashion">
                            Fashion
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/category/home">
                            Home
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/category/pets">
                            Pets
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/category/stationery">
                            Stationery
                        </NavLink>
                    </li>

                </ul>

                <div className="nav-buttons">
                    <NavLink to="/catalog" className="navbar-nav-item">
                        <Icons.CiHome className="navbar-nav-icon" />
                    </NavLink>
                    <WidgetCart />
                </div>
            </nav>
        </header>
    )
}

export default Navbar
