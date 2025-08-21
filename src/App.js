import "./App.css";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";
import React, { useState } from "react";
import AddItem from "./components/AddItem";
function App() {
  const productList = [
    {
      price: 99999,
      name: "Iphone 14 Pro Max",
      quantity: 0,
    },
    {
      price: 9999,
      name: "Samsung Galaxy S23 Ultra",
      quantity: 0,
    },
    {
      price: 4999,
      name: "OnePlus 11",
      quantity: 0,
    },
    {
      price: 1999,
      name: "Google Pixel 7a",
      quantity: 0,
    },
  ];
  let [productListState, setProductListState] = useState(productList);
  //calculate total amount
    let [totalAmount, setTotalAmount] = useState(0);


  //increment quantity function
  const incrementQuantity = (index) => {
    let newProductList = [...productListState];
    let newTotalAmount = totalAmount;
    newProductList[index].quantity += 1;
    newTotalAmount += newProductList[index].price;
    setTotalAmount(newTotalAmount);
    setProductListState(newProductList);
  };
  //decrement quantity function
  const decrementQuantity = (index) => {
    let newProductList = [...productListState];
    let newTotalAmount = totalAmount;
    // Check if quantity is greater than 0 before decrementing
    if (newProductList[index].quantity > 0)
    {
      newProductList[index].quantity -= 1;
      newTotalAmount += newProductList[index].price;
    }
    setTotalAmount(newTotalAmount);
    setProductListState(newProductList);
  };

  //reset function
  const resetQuantity = () => {
  let newProductList = productListState.map(product => ({
    ...product,
    quantity: 0
  }));
  setProductListState(newProductList);
  setTotalAmount(0);
};

const removeItem = (index) => {
  let newProductList = [...productListState];
  let newTotalAmount = totalAmount;
  newTotalAmount -= newProductList[index].quantity * newProductList[index].price;
  newProductList.splice(index, 1);
  setProductListState(newProductList);
  setTotalAmount(newTotalAmount);
};

const addItem = (name, price) => {
  let newProductList = [...productListState];
  newProductList.push({ 
    name: name, 
    price: price, 
    quantity: 0 
  });
  setProductListState(newProductList);
  // Update total amount if needed, or handle it separately

};

  return (
    <>
      <Navbar />
      <main className="container mt-5 ">
        <AddItem addItem={addItem}/>
        <ProductList
          productList={productListState}
          incrementQuantity={incrementQuantity}
          decrementQuantity={decrementQuantity}
          removeItem={removeItem}
        />
      </main>

      <Footer 
      totalAmount= {totalAmount} resetQuantity={resetQuantity}/>
    </>
  );
}

export default App;
