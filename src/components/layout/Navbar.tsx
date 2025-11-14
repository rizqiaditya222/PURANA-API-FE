import React from 'react'
import { ButtonA, ButtonB } from '@/components/ui/button'

const Navbar = () => {
    return (
        <div className='w-full flex justify-between items-center px-24 py-12 '>
            <h2 className="text-orangepurana-normal font-extrabold text-3xl">Purana API</h2>
            <div className='flex gap-12 text-foreground font-bold'>
                <p className='hover:text-orangepurana-normal border-b-2 border-white hover:border-orangepurana-normal transition-all duration-300 cursor-pointer'>Beranda</p>
                <p className='hover:text-orangepurana-normal border-b-2 border-white hover:border-orangepurana-normal transition-all duration-300 cursor-pointer'>Demonstrasi</p>
                <p className='hover:text-orangepurana-normal border-b-2 border-white hover:border-orangepurana-normal transition-all duration-300 cursor-pointer'>Fitur</p>
                <p className='hover:text-orangepurana-normal border-b-2 border-white hover:border-orangepurana-normal transition-all duration-300 cursor-pointer'>Pricing</p>
            </div>

            <div className='flex gap-4'>
                <ButtonA>Sign Up</ButtonA>
                <ButtonB>Sign In</ButtonB>
            </div>
        </div>
    )
}

export default Navbar
