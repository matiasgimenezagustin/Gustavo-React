import React from "react";
import { useNavigate } from "react-router"
import "./ItemDetail.css";
import Icons from "../../assets/Icons"
import ItemCount from "../ItemCount/ItemCount";

const ItemDetail = ({ item }) => {
    const navigate = useNavigate()
    return (
        <div className="item-detail-page">
            <button
                className="item-detail-back-btn"
                onClick={() => navigate(-1)}
            >
                <Icons.IoIosArrowRoundBack className="item-detail-back-icon" />
            </button>
            <div className="item-detail-content">
                <div className="item-detail-image-section">
                    <img
                        src={item.image}
                        alt={item.name}
                        className="item-detail-image"
                    />
                </div>
                <div className="item-detail-info-section">
                    <h1 className="item-detail-title">{item.name}</h1>
                    <p className="item-detail-category">Categoría: {item.category}</p>
                    <div className="item-detail-price">${item.price}</div>
                    <ItemCount initial={1} min={1} max={10} />
                    <button className="item-detail-add-btn">Agregar al carrito</button>
                </div>
            </div>
        </div>
    )
}

export default ItemDetail;
