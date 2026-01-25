import './Popular.css'
import Item from '../Item/Item'
import data_product from '../assets/all_product/data'
const Popular = () => {
  return (
   <div className="popular container">
  <h1 className="text-center">POPULAR IN MEN</h1>
  <hr />
  <div className="row">
    {data_product.map((item, i) => (
      <div key={i} className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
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

export default Popular
