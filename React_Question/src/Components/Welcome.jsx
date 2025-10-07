import React from 'react'
import Welcome_Coder from '../assets/Welcome_Coder.png';

const Welcome = () => {
    return (
        <div className='max-h-screen flex items-center justify-center'>
            <img src={Welcome_Coder} alt='pic' className='w-116 mt-10' />
        </div>
    )
}

export default Welcome