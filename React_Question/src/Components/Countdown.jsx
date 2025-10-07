import React, { useEffect, useState } from 'react'

const Countdown = () => {
    const [count, setCount] = useState(10)

    useEffect(() => {
        if (count <= 0) return;
        const timer = setInterval(() => {
            setCount((prev) => prev - 1)
        }, 1000)
        return () => clearInterval(timer)
    }, [count])

    return (
        <div className='w-full h-screen flex items-center justify-center'>
            <h1>Countdown : {count}</h1>
        </div>
    )
}

export default Countdown