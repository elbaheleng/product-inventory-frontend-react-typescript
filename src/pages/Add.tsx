import React, { useState } from 'react'
import { addProductApi, getAllProductsApi } from '../services/allApis';
import { Link, useNavigate } from 'react-router-dom';

function Add() {

    type productDetails = {
  proID: string;
  name: string;
  price : number;
  category: string;
  quantity: number;
};

    const navigate = useNavigate()
    const [validPrice, setValidPrice] = useState(true)
    const [addProductDetails, setAddProductDetails] = useState<productDetails>({
        proID: "",
        name: "",
        price: 0,
        quantity: 0,
        category: "all"
    })
    //  console.log(addProductDetails);

    const validatePrice = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.name == 'price') {
            setAddProductDetails({ ...addProductDetails, price: Number(e.target.value) })
            if (Number(e.target.value) < 0) {
                setValidPrice(false)
            } else {
                setValidPrice(true)

            }

        }
    }
    const handleAdd = async () => {
        const { proID, name, price, quantity, category } = addProductDetails

        if (!proID || !name || !price) {
            alert("Please fill product ID, name and price.")
        } else {
            const result1 = await getAllProductsApi("")
            const ids = result1.data.filter((item:productDetails) => item?.proID == proID)
            //console.log(ids.length);

            if (ids.length != 0) {
                alert("Enter a different Product ID")
            } else {
                const result = await addProductApi({ proID, name, price, quantity, category })
                if (result.status == 200) {
                    alert("Product added")
                    navigate('/')
                } else {
                    alert("Something went wrong")
                }
            }

        }
    }

    return (
        <>
            <div className='container'>
                <div className="row">
                    <Link to={'/'}><div className='text-end mt-5'><button className='btn btn-primary'>Back to List</button></div></Link>
                    <div className="col-md-3"></div>
                    <div className="col-md-6">
                        <div className='border shadow rounded p-3 mt-5'>
                            <h3 className='mb-3'>Add Product</h3>
                            <div className='mb-4'>
                                <input onChange={(e) => setAddProductDetails({ ...addProductDetails, proID: e.target.value })} className='form-control' type="text" placeholder='Product Id' />
                            </div>
                            <div className='mb-4'>
                                <input onChange={(e) => setAddProductDetails({ ...addProductDetails, name: e.target.value })} className='form-control' type="text" placeholder='Product Name' />
                            </div>
                            <div className='mb-3'>
                                <input name="price" onChange={(e) => validatePrice(e)} className='form-control' type="text" placeholder='Price' />
                                {!validPrice && <p className='text-danger'>*Enter a positive value</p>}
                            </div>
                            <div className='mb-3'>
                                <input onChange={(e) => setAddProductDetails({ ...addProductDetails, quantity: Number(e.target.value) })} className='form-control' type="text" placeholder='Quantity' />
                            </div>
                            <div className='mb-3'>
                                <label htmlFor="category">Choose category:</label>
                                <select
                                    id="category"
                                    className="form-control"
                                    value={addProductDetails.category} // bind to state
                                    onChange={(e) =>
                                        setAddProductDetails({ ...addProductDetails, category: e.target.value })
                                    }
                                >
                                    <option value="">Select Category</option>
                                    <option value="Laptop">Laptop</option>
                                    <option value="Mobile">Mobile</option>
                                </select>


                            </div>
                            <div className='mb-3 text-center'>
                                <button onClick={handleAdd} className='btn btn-primary'>Submit</button>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3"></div>
                </div>

            </div>
        </>
    )
}

export default Add