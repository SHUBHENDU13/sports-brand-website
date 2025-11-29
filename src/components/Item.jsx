import React from 'react'
import { useLocation } from 'react-router-dom'

function Item() {
    const location = useLocation();
    const { itemId, pageTitle } = location.state || {}
    // const queryParams = new URLSearchParams(location.search)
    // const itemId = queryParams.get('itemId')
    return (
        <div className='flex flex-col bg-pink-400 w-full'>
            <h3>{itemId}</h3>
            <h1>{pageTitle}</h1>
        </div>
    )
}

export default Item