import React, { useState } from 'react'
import UserStory from '../functionalComponents/UserStory'

const customers = [
  {
    id: 1,
    imgUrl: 'src/assets/profilePics/profile-pic1.jpg',
    name: 'Corey Graves',
    review: 'Best brand! Loved the products, highly recommended!'
  },
  {
    id: 2,
    imgUrl: 'src/assets/profilePics/profile-pic2.jpg',
    name: 'Alicia Bennett',
    review: 'Amazing quality and fast delivery. Will definitely buy again!'
  },
  {
    id: 3,
    imgUrl: 'src/assets/profilePics/profile-pic3.jpg',
    name: 'Marcus Hill',
    review: 'Great customer service and fantastic product selection.'
  },
  {
    id: 4,
    imgUrl: 'src/assets/profilePics/profile-pic4.jpg',
    name: 'Jasmine Ortega',
    review: 'I was impressed with the comfort and style of the clothes!'
  },
  {
    id: 5,
    imgUrl: 'src/assets/profilePics/profile-pic5.jpg',
    name: 'Daniel Foster',
    review: 'Affordable prices and excellent material. Five stars!'
  }
];


function About() {

  const [showStory, setShowStory] = useState(false)
  const [showReadMore, setShowReadMore] = useState(false)

  const handleShowStory = () => {
    return setShowStory((prev) => !prev)
  }

  const handleReadMore = () => {
    return setShowReadMore((prev) => !prev)
  }

  return (
    <div className='flex flex-col w-full pb-20 bg-[#2c3e50]'>
      <h1 className='text-white text-4xl ml-5 mt-2 font-extrabold'>Apex Athletics — Brand History & What Makes It Special</h1>
      <div className='ml-5 text-slate-200'>
        <h5 className='my-0.5'>Founded: 1986</h5>
        <h5 className='my-0.5'>Headquarters: Portland, Oregon</h5>
        <h5 className='my-0.5 italic'>Tagline: “Rise Beyond.”</h5>
      </div>
      <div className='ml-5 mt-3'>
        <h2 className={`font-bold hover:cursor-default ${showStory ? 'text-white' : 'text-blue-300'}`} onClick={handleShowStory}>Show Our Story{showStory ? '' : '...'}</h2>
        {
          showStory && 
          <div className='mr-5 text-slate-300'>
            <p>
              Apex Athletics began in 1986 when former collegiate sprinter Daniel Cross became frustrated with the lack of performance-driven running shoes on the market. After a career-ending injury, Cross teamed up with materials engineer Leah Rios to create footwear that prioritized both power and protection. Working out of a small garage with little more than a sewing machine and stacks of foam prototypes, they launched the first Apex shoe, the Apex Velocity Runner, which quickly gained attention among local athletes for its unusual combination of durability and explosive rebound.
            </p>
            <p>
              By the early 1990s, Apex expanded into apparel—introducing moisture-adaptive fabrics that changed breathability depending on body temperature. The company’s breakthrough came in 1994 when an unexpected win by an underdog marathoner wearing Apex shoes was televised globally, cementing the brand’s reputation as the choice for athletes who push past limits.  
            </p>
          </div>
        }
      </div>
      <div className='ml-5 text-white'>
        <h2 className={`font-bold hover:cursor-default ${showReadMore ? 'text-white' : 'text-blue-300'}`} onClick={handleReadMore}>Why Apex{showReadMore ? '' : '?'}</h2>
        {
          showReadMore && 
          <div>
            <h3 className='font-bold mt-2 italic'>What Apex Athletics Is About</h3>
            <p class="mb-4 text-base leading-relaxed text-slate-300">
              <span class="font-semibold">Performance Through Innovation:</span>
              Every product is engineered using data from real athletes. Apex is known for its AdaptiveFlex midsoles and TempShift fabric technology.
            </p>

            <p class="mb-4 text-base leading-relaxed text-slate-300">
              <span class="font-semibold">Athlete-First Design:</span>
              The company works closely with sports scientists, physiotherapists, and trainers to design gear that enhances movement and reduces injury risk.
            </p>

            <p class="mb-4 text-base leading-relaxed text-slate-300">
              <span class="font-semibold">Sustainability with Purpose:</span>
              Apex uses recycled polymers, waterless dye processes, and a “ReRise Program” that lets customers return worn gear for recycling.
            </p>

            <p class="mb-4 text-base leading-relaxed text-slate-300">
              <span class="font-semibold">Empowering Underdogs:</span>
              Many of the brand’s campaigns feature everyday athletes, community teams, and rising talents rather than big celebrity endorsements.
            </p>


            <h3 className='font-bold mt-2 italic'>What Makes Apex Special</h3>
            <p class="mb-4 text-base leading-relaxed text-slate-300">
              <span class="font-semibold">Experimental Lab Culture:</span>
              Apex’s innovation lab—nicknamed “The Forge”—is known for rapid prototyping and athlete testing sessions that run 24/7 during peak seasons.
            </p>

            <p class="mb-4 text-base leading-relaxed text-slate-300">
              <span class="font-semibold">Tech-Integrated Gear:</span>
              They were one of the first brands to introduce shoes with built-in micro-pressure sensors that track strike patterns and provide feedback through a mobile app.
            </p>

            <p class="mb-4 text-base leading-relaxed text-slate-300">
              <span class="font-semibold">Movement for Everyone:</span>
              Apex champions inclusivity with adaptive sports gear, wide-range sizing, and collaborations with disabled athletes to design better equipment.
            </p>

            <p class="mb-4 text-base leading-relaxed text-slate-300">
              <span class="font-semibold">Community Roots:</span>
              Despite global growth, Apex still funds local running clubs, community courts, and youth training programs in small towns around the world.
            </p>

          </div>
        }
      </div>
      <div className='mx-5 mt-10 grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4'>
        {
          customers.map((customer) => (
            <UserStory 
              key={customer.id}
              imgUrl={customer.imgUrl}
              name={customer.name}
              review={customer.review}
            />
          ))
        }
      </div>
    </div>
  )
}

export default About