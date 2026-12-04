import React from 'react'
import './EmotionItem.css'
import { getFoodImage } from '../util/getFoodImage'

const EmotionItem = ({ foodId, foodName, isSelected, onClick }) => {
    return (
        <div
            onClick={onClick}
            className={`EmotionItem ${isSelected ? `item_on_${foodId}` : ""}`}>
            <img src={getFoodImage(foodId)} alt={foodName} />
            <div>{foodName}</div>
        </div>
    )
}

export default EmotionItem