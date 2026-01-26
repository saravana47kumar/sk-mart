import './ProductDisplay.css'
import { useContext } from 'react'
import star_ico from '../assets/star_icon.png'
import star_dull from '../assets/star_dull_icon.png'
import { ShopContext } from '../../Context/ShopContext'

const ProductDisplay = ({ product }) => {
  const { addToCart } = useContext(ShopContext)

  return (
    <div className="container my-5">
      <div className="row g-4">

        {/* LEFT SECTION */}
        <div className="col-12 col-md-6">
          <div className="row g-3">

            {/* Thumbnail Images */}
            <div className="col-12 col-sm-2 d-flex d-sm-block gap-2">
              {[1, 2, 3, 4].map((_, i) => (
                <img
                  key={i}
                  src={product.image}
                  className="img-fluid border rounded"
                  alt=""
                />
              ))}
            </div>

            {/* Main Image */}
            <div className="col-12 col-sm-10 text-center">
              <img
                src={product.image}
                className="img-fluid rounded"
                alt=""
              />
            </div>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="col-12 col-md-6 d-flex flex-column justify-content-between">
          <h2 className="fw-bold">{product.name}</h2>

          {/* Rating */}
          <div className="d-flex align-items-center gap-1 my-2">
            <img src={star_ico} width="18" alt="" />
            <img src={star_ico} width="18" alt="" />
            <img src={star_ico} width="18" alt="" />
            <img src={star_ico} width="18" alt="" />
            <img src={star_dull} width="18" alt="" />
            <span className="text-muted ms-2">(122)</span>
          </div>

          {/* Price */}
          <div className="d-flex align-items-center gap-3 my-3">
            <span className="text-decoration-line-through text-muted fs-5">
              ${product.old_price}
            </span>
            <span className="text-danger fs-4 fw-semibold">
              ${product.new_price}
            </span>
          </div>

          {/* Description */}
          <p className="text-muted">
            Crafted from soft cotton, this polo features a breathable weave,
            ribbed collar, and a tailored fit for smart-casual style.
            Modern stretch denim with a tapered leg and faded wash.
          </p>

          {/* Sizes */}
          <div className="my-4">
            <h6 className="fw-semibold">Select Size</h6>
            <div className="d-flex gap-2 flex-wrap w-25">
              {['S', 'M', 'L', 'XL', 'XXL'].map(size => (
                <button
                  key={size}
                  className="btn btn-outline-secondary btn-sm"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Cart */}
          <button
            className="btn btn-danger btn-lg w-50"
            onClick={() => addToCart(product.id)}
          >
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  )
}

export default ProductDisplay
