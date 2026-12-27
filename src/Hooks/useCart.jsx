import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {addToCart, decreseQuantity, increaseQuantity, removeFromCart } from '../Store/ProductSlice'

function useCart(productData) {
    const cartData = useSelector((store) => store.product.cart);
    const dispatch = useDispatch();
    const isProductInCart = cartData[productData?.id]? true:false;
    function handleCart(){
        console.log("is Called");
        if(isProductInCart){
            dispatch(removeFromCart(productData?.id));
        }else{
            dispatch (addToCart(productData));
        }
    }
    function incQuantity(){
        dispatch(increaseQuantity(productData?.id));
    }
    function decQuantity(){
        dispatch(decreseQuantity(productData?.id));
    }
  return {isProductInCart, handleCart, incQuantity,decQuantity};
};

export default useCart