import React, { useState } from 'react'

const Counter = () => {
    const [count, setCount] = useState(0)

    const increment = () => {
        setCount(count + 1)
    }

    const decrement = () => {
        if (count <= 0) {
            alert("negative values are not allowed")
        }
        else {
            setCount(count - 1)
        }
    }

    const reset = () => {
        setCount(0);
    }

    return (
        <div className='w-full h-screen flex items-center justify-center'>
            <div className=''>
                <div className=''>
                    <h1 className='text-center'>count : {count} </h1>
                </div>
                <div className=''>
                    <button onClick={increment} className='cursor-pointer border-1 border-gray-400 rounded-xs p-2 m-2'>Increment</button>
                    <button onClick={decrement} className='cursor-pointer border-1 border-gray-400 rounded-xs p-2 m-2'>Decrement</button>
                    <button onClick={reset} className='cursor-pointer border-1 border-gray-400 rounded-xs p-2 m-2'>Reset</button>
                </div>
            </div>
        </div>
    )
}

export default Counter