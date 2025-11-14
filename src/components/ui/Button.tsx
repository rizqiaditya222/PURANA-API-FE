import React from 'react'

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
}

export const ButtonA = ({ children, onClick }: ButtonProps) => {
  return (
    <button 
      onClick={onClick}
      className='group relative rounded-full px-6 py-3 text-xl font-medium overflow-hidden transition-all duration-300'
    >
      <span className='absolute inset-0 rounded-full p-0.5 bg-linear-to-b from-yellowpurana-normal to-orangepurana-normal group-hover:p-0 transition-all duration-300'>
        <span className='flex h-full w-full items-center justify-center rounded-full bg-white group-hover:bg-transparent transition-all duration-300' />
      </span>
      <span className='relative bg-linear-to-b from-yellowpurana-normal to-orangepurana-normal bg-clip-text text-transparent group-hover:text-white transition-all duration-300'>
        {children}
      </span>
    </button>
  )
}

export const ButtonB = ({ children, onClick }: ButtonProps) => {
  return (
    <button 
      onClick={onClick}
      className='group relative rounded-full px-6 py-3 text-xl font-medium overflow-hidden transition-all duration-300'
    >
      <span className='absolute inset-0 rounded-full p-0 bg-linear-to-b from-yellowpurana-normal to-orangepurana-normal group-hover:p-0.5 transition-all duration-300'>
        <span className='flex h-full w-full items-center justify-center rounded-full bg-transparent group-hover:bg-white transition-all duration-300' />
      </span>
      <span className='relative text-white group-hover:bg-linear-to-b group-hover:from-yellowpurana-normal group-hover:to-orangepurana-normal group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300'>
        {children}
      </span>
    </button>
  )
}
