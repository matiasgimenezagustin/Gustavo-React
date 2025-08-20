import ItemList from "../ItemList/ItemList"
import items from "../../data/itemsData"
import { useEffect, useState } from "react"

const ItemListContainer = ({ welcomeMessage, category }) => {
    const [itemsList, setItemsList] = useState([])
    const getItemsByCategory = (category) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                if (!category) {
                    resolve(items)
                } else {
                    resolve(items.filter(item => item.category === category))
                }
            }, 500)
        })
    }

    async function loadItemsFiltered(){
        const res = await getItemsByCategory(category)
        setItemsList(res)
    }

    useEffect(() => {
        loadItemsFiltered()
    }, [category])

    return (
        <section>
            <h1>{welcomeMessage}</h1>
            <ItemList items={itemsList} />
        </section>
    )
}

export default ItemListContainer
