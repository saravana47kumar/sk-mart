import { useContext, useState } from 'react';
import './ShopCategory.css';
import { ShopContext } from '../Context/ShopContext';
import Item from '../Components/Item/Item';

const ShopCategory = (props) => {
  const { all_product } = useContext(ShopContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState('');

  const filteredProducts = all_product
    .filter((item) => item.category === props.category)
    .filter((item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === 'az') return a.name.localeCompare(b.name);
    if (sortOption === 'za') return b.name.localeCompare(a.name);
    if (sortOption === 'low-high') return a.new_price - b.new_price;
    if (sortOption === 'high-low') return b.new_price - a.new_price;
    return 0;
  });

  return (
    <div className='shop-category container my-4'>
      {/* Banner Section */}
      <div className='text-center mb-4'>
        <img
          className='img-fluid rounded shopcategory-banner'
          src={props.banner}
          alt='Category Banner'
        />
      </div>

      {/* Filter and Sort Controls */}
      <div className='row mb-4 align-items-center'>
        <div className='col-md-4'>
          <h5>
            Showing {sortedProducts.length} products in {props.category}
          </h5>
        </div>

        {/* Search Box */}
        <div className='col-md-4'>
          <input
            type='text'
            className='form-control'
            placeholder='Search product...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Sort Dropdown */}
        <div className='col-md-4 text-md-end mt-3 mt-md-0'>
          <div className='d-inline-flex align-items-center'>
            <span className='me-2 fw-semibold'>Sort by:</span>
            <select
              className='form-select'
              style={{ width: 'auto' }}
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value=''>Default</option>
              <option value='az'>Name: A to Z</option>
              <option value='za'>Name: Z to A</option>
              <option value='low-high'>Price: Low to High</option>
              <option value='high-low'>Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className='row g-4'>
        {sortedProducts.length > 0 ? (
          sortedProducts.map((item, i) => (
            <div key={i} className='col-8 col-md-4 col-lg-3'>
              <Item
                id={item.id}
                name={item.name}
                image={item.image}
                new_price={item.new_price}
                old_price={item.old_price}
              />
            </div>
          ))
        ) : (
          <div className='text-center py-5'>
            <h6 className='text-muted'>No products found.</h6>
          </div>
        )}
      </div>

      {/* Load More Button */}
      <div className='text-center mt-4'>
        <button className='btn btn-outline-primary px-4 py-2'id='explore_more' >
          Explore More
        </button>
      </div>
    </div>
  );
};

export default ShopCategory;
