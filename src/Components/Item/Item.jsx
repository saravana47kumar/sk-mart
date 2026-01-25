import './Item.css'
import { Link } from 'react-router-dom'
const Item = (props) => {
  return (
        <div className="row">
        <div className='item'>
         <Link to={`/product/${props.id}`}><img onClick={window.scrollTo({top:0,left:0,behavior:"smooth"})} src={props.image} alt="" className='item-img'/></Link>  
          <p>{props.name}</p>
          <div className="item-prices">
            <div className="item-price-new">
              ${props.new_price}
            </div>
            <div className="item-price-old">
              ${props.old_price}
            </div>
          </div>
        </div>
        </div>
  )
}

export default Item
