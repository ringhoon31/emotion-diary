import React from 'react'
import './Viewer.css'
import { foodList } from '../util/constants'
import { getFoodImage } from '../util/getFoodImage'

const Viewer = ({ foodId, content }) => {

    const foodItem = foodList.find(
        (item) => String(item.foodId) == String(foodId)
    )

    return (
        <div className='Viewer'>
            <section className="viewer-img-section">
                <h4>오늘의 음식</h4>

                <div className={`emotion-img-wrapper img-${foodId}`}>
                    <img
                        src={getFoodImage(foodId)}
                        alt={foodItem?.foodName}
                    />
                    <div>
                        {foodItem?.foodName}
                    </div>
                </div>
            </section>

            <section className="content-section">
                <h4>오늘의 식사 기록</h4>

                <div className="content-wrapper">
                    {content}
                </div>
            </section>
        </div>
    )
}

export default Viewer