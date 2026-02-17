import React from 'react'

const Cards = (props) => {
  return (
    <div>
      <div className='h-[350px] w-[300px] bg-white rounded-4xl p-[30px] shadow-2xl m-[30px]'>
            <div className='h-[50px] w-[50px] bg-white rounded-[50%] border-[1px] border-gray-400'>
                <img src={props.logo}alt="" />
            </div>
            <h3 className='text-black mt-[25px] text-[20px]'>{props.company}</h3>
            <h3 className='text-black text-[22px] font-bold mt-[13px]'>{props.jobTile}</h3>
            <div className='flex mt-[7px] gap-[10px]'>
                <div className='bg-gray-300 rounded-2xl p-[4px]'>{props.employmentType}</div>
                <div className='bg-gray-300 rounded-2xl p-[4px]'>{props.level}</div>
            </div>

            <hr className='mt-[40px]' />
            <div className='flex gap-[40px]'>
                 <h2 className='mt-[20px] font-bold'>{props.salary}
                <br />{props.location}
                </h2>

            <button className='bg-black text-white p-[5px] h-10 mt-[22px] rounded-2xl border-0'>Apply Now</button>
            </div>
           

      </div>
    </div>
  )
}

export default Cards
