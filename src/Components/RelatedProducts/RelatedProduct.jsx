import './RelatedProduct.css'
import data_product from '../assets/all_product/data'
import Item from '../Item/Item'

const RelatedProduct = () => {
  return (
    <div className="container my-5">
      
      {/* Heading */}
      <div className="text-center mb-4">
        <h2 className="fw-bold">Related Products</h2>
        <hr className="w-25 mx-auto" />
      </div>

      {/* Product Grid */}
      <div className="row g-4">
        {data_product.map((item, i) => (
          <div
            key={i}
            className="col-12 col-md-4 col-lg-3"
          >
            <Item
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          </div>
        ))}
      </div>

    </div>
  )
}

export default RelatedProduct
