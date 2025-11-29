import React, { useEffect, useState } from 'react'
import Tile from '../functionalComponents/tile'

function Home() {
  const [showAll, setShowAll] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // const tiles = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]
  const tiles = [
    "T-shirt",
    "Jeans",
    "Hoodie",
    "Sweatpants",
    "Blazer",
    "Dress",
    "Skirt",
    "Shorts",
    "Jacket",
    "Coat",
    "Sweater",
    "Tank Top",
    "Button-up Shirt",
    "Cardigan",
    "Leggings",
    "Polo Shirt",
    "Overalls",
    "Scarf",
    "Beanie",
    "Raincoat"
  ];

  const bannerImages = [
    'src/assets/images/home-banner1.jpg',
    'src/assets/images/home-banner2.jpg',
    'src/assets/images/home-banner3.jpg',
    'src/assets/images/home-banner4.jpg'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % bannerImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [bannerImages.length])

  const visibleTiles = showAll ? tiles : tiles.slice(0,10)

  return (
    <div className='flex flex-col w-full pb-20 bg-[#2c3e50]'>
        {/* <h1 className='text-slate-700'>Home</h1> */}
        {/* <div className='w-full'>
          <img 
            src={bannerImages[currentImageIndex]} 
            alt='Banner'
            className='w-screen h-[500px] object-cover'/>
        </div> */}
        <div className='relative w-full h-[500px] overflow-hidden'>
          
          <div
            className='flex transition-transform duration-1000 ease-in-out'
            style={{
              transform: `translateX(-${currentImageIndex * 100}%)`
            }}>
              {
                bannerImages.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`Banner ${index+1}`}
                    className='w-full h-[500px] object-cover flex-shrink-0'/>
                ))
              }
          </div>
          <div className='absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2'>
            
              {
                bannerImages.map((_, index) => (
                  <div
                    key={index}
                    className={`w-3 h-3 rounded-full ${
                      currentImageIndex === index ? 'bg-white' : 'bg-gray-400'
                    }`}
                  ></div>
                ))
              }
          </div>
        </div>
          <div className='w-full mt-5 mb-2'>
            <h3 className='text-white text-4xl ml-10'>Trending</h3>
          </div>
        <div className='flex flex-row min-w-100 max-h-100 items-center overflow-x-scroll gap-4 py-2 mx-2'>
          {visibleTiles.map((tile) => {
            return <Tile key={tile} title={tile}/>
          })}
          {
            !showAll && (
              <button
                onClick={() => setShowAll(true)}
                className='flex w-[80px] h-[20px] text-black m-2 justify-center items-center flex-shrink-0 rounded-4xl'
                >
                View More...
              </button>
            )
          }
        </div>
        <div className='flex flex-row min-w-100 items-center overflow-x-scroll gap-4 py-2 mx-2'>
          {visibleTiles.map((tile) => {
            return <Tile key={tile} title={tile}/>
          })}
          {
            !showAll && (
              <button
                onClick={() => setShowAll(true)}
                className='flex w-[80px] h-[20px] text-black m-2 justify-center items-center flex-shrink-0 rounded-4xl'
              >
                View More...
              </button>
            )
          }
        </div>
    </div>
  )
}

export default Home