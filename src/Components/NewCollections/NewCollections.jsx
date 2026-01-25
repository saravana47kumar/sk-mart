import './NewCollections.css'
import new_collection from '../assets/all_product/new_collections'
import Item from '../Item/Item'
const NewCollections = () => {
  return (
     <div className="new-collection container">
  <h1 className="text-center">NEW COLLECTIONS</h1>
  <hr />
  <div className="row">
    {new_collection.map((item, i) => (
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

export default NewCollections
