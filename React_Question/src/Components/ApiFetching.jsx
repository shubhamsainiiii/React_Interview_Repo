import React, { useEffect, useState } from 'react'
import axios from 'axios'
const ApiFetching = () => {
    const [data, setData] = useState([])

    // <-------api fetching with fetch .then-.catch------->
    // useEffect(() => {
    //     fetch('https://fakestoreapi.com/products')
    //         .then((response) => response.json())
    //         .then((item) => setData(item))
    //         .catch((err) => console.error("could not get products", err))
    // }, [])


    // <-------api fetching with fetch async/await+try-catch------->
    // useEffect(() => {
    //     const fetchData = async () => {
    //         try {
    //             const res = await fetch('https://fakestoreapi.com/products');
    //             const prdData = await res.json();
    //             setData(prdData)
    //         }
    //         catch (error) {
    //             console.error("could not get products", error)
    //         }
    //     }
    //     fetchData();
    // }, [])

    // <-------api fetching with axios .then-.catch------->
    // useEffect(() => {
    //     axios.get('https://fakestoreapi.com/products')
    //         .then((response) => setData(response.data))
    //         .catch((error) => console.error("couldn't get products", error))
    // }, [])

    // <-------api fetching with axios async/await+try-catch------->
    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get('https://fakestoreapi.com/products')
                setData(res.data)
            }
            catch (error) {
                console.error("couldn't get products", error)
            }
        }
        fetchData();
    }, [])

    return (
        <div className="px-6 py-14 bg-gray-100 min-h-screen">
            <h1 className="text-3xl font-bold mb-6 text-center">Product Details</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {data.map((prd) => (
                    <div
                        key={prd.id}
                        className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                    >
                        <img
                            src={prd.image}
                            alt={prd.title}
                            className="h-40 w-full object-contain mb-4"
                        />
                        <h2 className="text-lg font-semibold mb-2">{prd.title}</h2>
                        <p className="text-gray-700 mb-1">Price: ${prd.price}</p>
                        <p className="text-gray-500 text-sm">Category: {prd.category}</p>
                        <button className="mt-3 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors">
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ApiFetching