import React from 'react'
import { NavLink } from 'react-router'
import Icons from '../../assets/Icons'

const WidgetCart = () => {
    return (
        <NavLink to="/cart" className="navbar-nav-item">
            <Icons.CiShoppingCart className="navbar-nav-icon" />
        </NavLink>
    )
}

export default WidgetCart