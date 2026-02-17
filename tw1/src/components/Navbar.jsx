import React from 'react'

const Navbar = () => {
  return (
    <div className='flex items-center gap-[50px] bg-white h-[50px]'>
      <h2 className='text-[30px] text-blue-[434] pl-[15px]'>Microsoft</h2>
      <h3>Microsoft 365</h3>
      <h3>Teams</h3>
      <h3>Copilot</h3>
      <h3>Surface</h3>
      <h3>Xbox</h3>

      <div className='flex items-center gap-[50px] ml-[400px] '>
        <h2>All Microsoft</h2>
        <h2>Search</h2>
        <h2>Cart</h2>
        <h2>Sign in</h2>

      </div>

    </div>

  )
}

export default Navbar
