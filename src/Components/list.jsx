import React from 'react'

 const list = () => {
  return (
    <div>
        {foods.map((food) => (
            <div key={food.id} className='w-75 border border-black'>
                <h1 className='text-4xl text-red-500'>{food.title}</h1>
                <p>{food.price}</p>
            </div>
        ))}
    </div>
  )
}

export default list