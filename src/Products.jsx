import React from 'react'

function Products() {
  var[products,SetProducts]=React.useState([]);
  fetch("https://dummyjson.com/products")
  .then((res)=>res.json())
  .then((data)=>{
    // console.log(data);
  SetProducts (data.products);
});
  return (
    <div>
      <h1>Products</h1>
      <table className='table table-stripped table-bordered'>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Price</th>
            <th>Rating</th>
            <th>Stock</th>
            <th>Image</th>
          </tr>
          <tbody>
                  {
                    products.map((prod)=>{
                       return(
                           <tr>
                             <td>{prod.title}</td>
                             <td>{prod.category}</td>
                             <td>{prod.price}</td>
                             <td>{prod.rating}</td>
                             <td>{prod.stock}</td>
                             <td>
                             <img src={prod.thumbnail} style={{width:"50px"}} alt=""/>
                             </td>
                          </tr> 
                      )
                    })
                  }
          </tbody>
      </table>
    </div>
  )
}

export default Products
