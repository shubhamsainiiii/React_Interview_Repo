import React, { useEffect, useState } from 'react'

const Countdown2 = () => {
    const [count, setCount] = useState(0);
    const [isStart, setIsStart] = useState(false);

    useEffect(() => {
        let timer;
        if (isStart && count > 0) {
            timer = setInterval(() => {
                setCount((prev) => prev - 1)
            }, 1000)
        }
        return () => clearInterval(timer)
    }, [isStart, count])

    const startCountdown = () => {
        setCount(10);
        setIsStart(true);
    }

    return (
        <>
            <div className='flex flex-col h-screen items-center justify-center'>
                <h1 className='text-black'>Countdown : {count}</h1>
                <button onClick={startCountdown} className='px-4 py-1 m-3 border-1 rounded-lg cursor-pointer bg-gray-300 hover:bg-gray-200 transition-all duration-500'>Start</button>
            </div>
        </>
    )
}

export default Countdown2