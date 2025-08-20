import React, { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router"
import items from "../../data/itemsData"
import ItemDetail from "../ItemDetail/ItemDetail"

const ItemDetailContainer = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [item, setItem] = useState(null)
    const getItemById = (id) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const found = items.find(item => String(item.id) === id)
                resolve(found)
            }, 500)
        })
    }

    useEffect(() => {
        getItemById(id).then(res => {
            if (!res) {
                navigate("/catalog")
            } else {
                setItem(res)
            }
        })
    }, [id, navigate])

    return (
        <>
            {
                item 
                ? <ItemDetail item={item} /> 
                : <h2>Cargando item...</h2>
            }
        </>
    )
}

export default ItemDetailContainer
