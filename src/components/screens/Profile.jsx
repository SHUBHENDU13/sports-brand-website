import React from 'react'
import { useParams } from 'react-router-dom'

function Profile() {
    const params = useParams()

    return (
        <div className='flex w-1/2 bg-amber-400 justify-center items-center rounded-2xl'>
            <h1>Profile: {params.profileId}</h1>
        </div>
    )
}

export default Profile