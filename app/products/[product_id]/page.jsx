import Link from 'next/link';
import React from 'react';

const page = async ({ params }) => {
    const { product_id } = await params;

    const data = await fetch(`http://localhost:5000/products/${product_id}`)
    const product = await data.json();

    console.log(product_id);
    console.log(product);



    return (
        <div className='flex flex-col justify-center items-center h-screen'>
            <h1 className='text-2xl font-extrabold  uppercase'>this is single page</h1>
            <div  className='border border-amber-200 bg-gray-200 p-10'>
                <h1>{product.name}</h1>
                <p>{product.description}</p>
                <Link href='/products'>
                    <button className='cursor-pointer bg-amber-400 px-5 py-2 rounded-2xl mt-5'>Go back</button>
                </Link>
            </div>
        </div>
    );
};

export default page;