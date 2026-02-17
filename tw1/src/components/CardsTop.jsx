import React from 'react'

const CardsTop = () => {
  return (
    <div className='flex gap-[40px] justify-center mt-[80px] '>
      <div className='h-[450px] w-[300px] shadow-xl shadow-black rounded-2xl'>
        <img className='pb-8' src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/Content-Card-Surface-Laptop-AI-7Ed-Sapphire-MC001?wid=380&hei=213&fit=crop" alt="" />
        <h2 className='text-3xl pb-8 pl-2'>Surface Laptop</h2>
        <p className='text-[18px] pb-7 pl-2'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Magnam.</p>
        <button className='text-[15px] bg-blue-600 p-2 rounded-b-lg ml-2'>Learn More</button>
      </div>
      <div className='h-[450px] w-[300px] shadow-xl shadow-black rounded-2xl'>
         <img className='pb-8' src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/gldn-XSX-CP-Xbox-Series-X?wid=380&hei=213&fit=crop" alt="" />
        <h2 className='text-3xl pb-8 pl-2'>Xbox Series X</h2>
        <p className='text-[18px] pb-7 pl-2'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Magnam.</p>
        <button className='text-[15px] bg-blue-600 p-2 rounded-b-lg ml-2'>Learn More</button>
      </div>
      <div className='h-[450px] w-[300px] shadow-xl shadow-black rounded-2xl'>
         <img className='pb-8' src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/gldn-XSS-CP-Xbox-Series-S-Evergreen?wid=380&hei=213&fit=crop" alt="" />
        <h2 className='text-3xl pb-8 pl-2'>Xbox Series S</h2>
        <p className='text-[18px] pb-7 pl-2'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Magnam.</p>
        <button className='text-[15px] bg-blue-600 p-2 rounded-b-lg ml-2'>Learn More</button>

      </div>
      <div className='h-[450px] w-[300px] shadow-xl shadow-black rounded-2xl'>
         <img className='pb-8' src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/Content-Card-Digital-Content-Xbox-Game-Pass-Oct25?wid=380&hei=213&fit=crop" alt="" />
        <h2 className='text-3xl pb-8 pl-2'>Xbox Game Pass </h2>
        <p className='text-[18px] pb-7 pl-2'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Magnam.</p>
        <button className='text-[15px] bg-blue-600 p-2 rounded-b-lg ml-2'>Learn More</button>
      </div>
    </div>
  )
}

export default CardsTop
