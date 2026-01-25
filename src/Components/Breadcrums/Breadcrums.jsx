import './Breadcrums.css'
import arr_ico from '../assets/arrow_ico.jpg'
const Breadcrums = (props) => {
    const{product}=props;
  return (
    <div className='breatcrums'>
      <div>
      Home <img src={arr_ico} alt=""  id='arrow_ico'/> Shop <img src={arr_ico} alt="" id='arrow_ico' /> {product.category} <img src={arr_ico} alt=""  id='arrow_ico'/> {product.name}
      </div>
    </div>
  )
}

export default Breadcrums
