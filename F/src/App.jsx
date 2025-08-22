
//rfce--> boilerplate code
import React, { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios';

function App() {

  const [products, setProducts] = useState([]);
  useEffect(() => {
    const fetchdata = async () => {
      const response = await axios.get("http://localhost:3000/api/products")
      setProducts(response.data)
    }
    fetchdata();
  }, [])
  
  return (
    <div>
     {products.map((product) => {
      return (
        <div>
          <h1>{product.title}</h1>
          <img src={product.image}/>
        </div>
      )
     })}
    </div>
  )
}

export default App

