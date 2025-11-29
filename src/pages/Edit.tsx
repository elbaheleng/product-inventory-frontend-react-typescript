import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { editAProductApi, getAProductApi } from '../services/allApis';

function Edit() {
    type productDetails = {
        proID: string;
        name: string;
        price: number;
        category: string;
        quantity: number;
    };

    const { proID } = useParams()
    const navigate = useNavigate()
    const [validPrice, setValidPrice] = useState(true)

    const [productDetails, setProductDetails] = useState<productDetails>({
        proID: "",
        name: "",
        price: 0,
        quantity: 0,
        category: "all"
    })

    const getAProduct = async (proID: string) => {
        const result = await getAProductApi(proID)

        if (result.status == 200) {
            setProductDetails(result.data)
        }
    }
    // console.log(productDetails);
    const validatePrice = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.name == 'price') {
            setProductDetails({ ...productDetails, price: Number(e.target.value) })
            if (Number(e.target.value) < 0) {
                setValidPrice(false)
            } else {
                setValidPrice(true)
            }
        }
    }

    const handleEdit = async () => {
        const { proID, name, price, quantity, category } = productDetails
        if (!proID || !name || !price) {
            alert("Please fill product ID, name and price.")
        } else {
            const result = await editAProductApi(proID, { proID, name, price, quantity, category })
            if (result.status == 200) {
                alert("Product updated")
                navigate('/')
            } else {
                alert("Something went wrong")
            }
            // }
        }
    }
    useEffect(() => {
        if (proID) getAProduct(proID);
    }, [proID])
    return (
        <>
            <div className='container'>
                <div className="row">
                    <Link to={'/'}><div className='text-end mt-5'><button className='btn btn-primary'>Back to List</button></div></Link>
                    <div className="col-md-3"></div>
                    <div className="col-md-6">
                        <div className='border shadow rounded p-3 mt-5'>
                            <h3 className='mb-3'>Edit Product</h3>
                            <div className='mb-4'>
                                <input readOnly value={productDetails.proID} onChange={(e) => setProductDetails({ ...productDetails, proID: e.target.value })} className='form-control' type="text" placeholder='Product ID' />
                            </div>
                            <div className='mb-4'>
                                <input value={productDetails.name} onChange={(e) => setProductDetails({ ...productDetails, name: e.target.value })} className='form-control' type="text" placeholder='Product Name' />
                            </div>
                            <div className='mb-3'>
                                <input name="price" value={productDetails.price} onChange={(e) => validatePrice(e)} className='form-control' type="text" placeholder='Price' />
                                {!validPrice && <p className='text-danger'>*Enter a positive value</p>}

                            </div>
                            <div className='mb-3'>
                                <input value={productDetails.quantity} onChange={(e) => setProductDetails({ ...productDetails, quantity: Number(e.target.value) })} className='form-control' type="text" placeholder='Quantity' />
                            </div>
                            <div className='mb-3'>
                                <input value={productDetails.category} onChange={(e) => setProductDetails({ ...productDetails, category: e.target.value })} className='form-control' type="text" placeholder='Category' />
                            </div>
                            <div className='mb-3 text-center'>
                                <button onClick={handleEdit} className='btn btn-primary'>Submit</button>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3"></div>
                </div>

            </div>
        </>
    )
}

export default Edit