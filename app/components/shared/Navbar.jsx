import Link from 'next/link';
import React from 'react';

const Navbar = () => {
    return (
        <div className='flex justify-between container mx-auto items-center bg-amber-200 px-10 py-5 '>
            <h1 className='flex gap-4 text-xl font-black'>Our Products</h1>
            <div className='flex gap-4 text-md font-extrabold'>
                <Link href='/'> Home </Link>
                <Link href='/about'> About </Link>
                <Link href='/products'> products </Link>
                <Link href='/blog'> Blog </Link>
                
            </div>
            <div>
                <Link href='/contact'>
                <button className='bg-amber-100 px-5 py-3 '>Contact </button> 
                </Link>
            </div>
        </div>
    );
};

export default Navbar;