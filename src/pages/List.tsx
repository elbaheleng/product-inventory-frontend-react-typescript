import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { deleteProductApi, getAllProductsApi } from '../services/allApis'


function List() {
    type Product = {
  proID: string;
  name: string;
  price : number;
  category: string;
  quantity: number;
};
        

    const [allProduts, setAllProducts] = useState<Product[]>([])
    const [tempProduts, settempProducts] = useState<Product[]>([])

    const [deleteStatus, setDeleteStatus] = useState('')
    const [searchKey, setSearchKey] = useState("")

    
    
    const getAllProducts = async (searchKey?:string) => {
        const result = await getAllProductsApi(searchKey)
   
        
        if (result.status == 200) {
            setAllProducts(result.data)
            settempProducts(result.data)

        } else {
            alert("Something went wrong")
        }
    }

    const deleteProduct = async (proID : string) => {
            const result = await deleteProductApi(proID) 
       
            if (result.status == 200) {
                setDeleteStatus(result.data)
                 alert("Product deleted")
                 getAllProducts(searchKey);
            }
        
    }

    const filter = (data: string) => {
        if (data == 'all') {
            setAllProducts(tempProduts)
        } else {
            setAllProducts(tempProduts.filter((item) =>
                item.category.toLowerCase() == data
            ));
        }
    }
    useEffect(() => {
        getAllProducts(searchKey)
       
    }, [deleteStatus, searchKey])

    return (
        <>
            <div className='container'>
                
                    <h1 className='mt-5 text-primary'>Welcome to Product Inventory Manager</h1>
               
                <div className='d-flex justify-content-end'>
                    <Link to={'/add'}><button className=' btn btn-primary'>Add Product</button></Link>
                </div>
                <div>
                    <input onChange={(e) => setSearchKey(e.target.value)} className='w-75 rounded px-3 py-2' type="text" placeholder='Search by Product Name' />
                </div>
                <div className='d-flex my-3'>
                    <div className='me-3'>
                        <p>Filter</p>
                    </div>
                    <div className='me-3'>
                        <input className='me-1' onChange={() => filter('all')} type='radio' name="filter" id="all"></input>
                        <label htmlFor="all">All</label>
                    </div>
                    <div className='me-3'>
                        <input className='me-1' onChange={() => filter('mobile')} type='radio' name="filter" id="mobile"></input>
                        <label htmlFor="mobile">Mobile</label>
                    </div>
                    <div>
                        <input className='me-1' onChange={() => filter('laptop')} type='radio' name="filter" id="laptop"></input>
                        <label htmlFor="laptop">Laptop</label>
                    </div>
                </div>
                <p className='fs-4'>List of all products</p>
                {allProduts?.length > 0 ? <table className='text-center mb-3'>
                    <thead className='bg-primary text-white'>
                        <tr>
                            <th className='border px-3 py-2'>Sl. No.</th>
                            <th className='border px-3 py-2'>Product ID</th>
                            <th className='border px-3 py-2'>Product Name</th>
                            <th className='border px-3 py-2'>Price</th>
                            <th className='border px-3 py-2'>Quantity</th>
                            <th className='border px-3 py-2'>Category</th>
                            <th className='border px-3 py-2'>Actions</th>

                        </tr>
                    </thead>
                    <tbody>
                        {allProduts?.map((item, index) => (
                            <tr key={index}>
                                <th className='border px-3 py-2'>{index + 1}</th>
                                <th className='border px-3 py-2'>{item?.proID}</th>
                                <th className='border px-3 py-2'>{item?.name}</th>
                                <th className='border px-3 py-2'>{item?.price}</th>
                                <th className='border px-3 py-2'>{item?.quantity}</th>
                                <th className='border px-3 py-2'>{item?.category}</th>
                                <th className='border px-3 py-2'>
                                    <Link to={`/edit/${item?.proID}`}><button className='btn btn-success me-3'>Edit</button></Link>
                                    <button onClick={() => deleteProduct(item?.proID)} className='btn btn-danger'>Delete</button>

                                </th>
                            </tr>
                        ))}



                    </tbody>
                </table> :

                    <p>No Products to show.</p>}

            </div>
           
        </>
    )
}

export default List