import React, { useState } from "react"
import "./ItemCount.css"

const ItemCount = ({ initial = 1, min = 1, max = 10 }) => {
    const [count, setCount] = useState(initial)
    const handleIncrement = () => {
        if (count < max) setCount(count + 1)
    }
    const handleDecrement = () => {
        if (count > min) setCount(count - 1)
    }

    return (
        <div className="item-count">
            <button onClick={handleDecrement} className="count-btn">-</button>
            <span className="count-value">{count}</span>
            <button onClick={handleIncrement} className="count-btn">+</button>
        </div>
    )
}

export default ItemCount
