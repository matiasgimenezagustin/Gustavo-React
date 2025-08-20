import Item from "../Item/Item"
import "./ItemList.css"

const ItemList = ({ items }) => {
  return (
    <div className="items-container">
      {items.map(item => (
        <Item
          key={item.id}
          id={item.id}
          name={item.name}
          image={item.image}
          price={item.price}
          category={item.category}
        />
      ))}
    </div>
  )
}

export default ItemList