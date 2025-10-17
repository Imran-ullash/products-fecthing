import Link from 'next/link';
import React from 'react';

const page = async () => {

    const data = await fetch('http://localhost:5000/products/')
    const products = await data.json()

    return (
        <div>
            <div className=' flex justify-center items-center'>
                <h1 className='text-5xl font-black capitalize '>this is products page</h1>
            </div>
            <div>
                <div className='grid grid-cols-3 container mx-auto gap-5 py-5 rounded-2xl' >
                    {
                        products.map(product => (
                            <div key={product.id} className='border border-amber-200 bg-gray-200 p-10'>
                                <h1 >{product.name}</h1>
                                <p>{product.description}</p>
                                <Link href={`/products/${product.id}`}>
                                <button className='cursor-pointer bg-amber-400 px-5 py-2 rounded-2xl mt-5'>View details</button>
                                </Link>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    );
};

export default page;