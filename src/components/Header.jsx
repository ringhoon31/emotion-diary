import React from 'react'
import './Header.css'

const Header = ({ title, leftChild, rightChild }) => {
    return (

        <header className='Header'>
            <h2>기억에 남는 식사를 기록해보아요</h2>

            <div className="header_nav">
                <div className="header_left">{leftChild}</div>
                <div className="header_center">{title}</div>
                <div className="header_right">{rightChild}</div>
            </div>
        </header>
    )
}

export default Header