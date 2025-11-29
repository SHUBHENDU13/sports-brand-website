import React from 'react'
import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div className='flex flex-col gap-2'> 
        404 Not found
        <div className='flex justify-center'>
            <Link to='/' className='bg-amber-700 w-50 rounded-2xl'>Back to Home</Link>
        </div>

    </div>
  )
}

export default NotFoundPage