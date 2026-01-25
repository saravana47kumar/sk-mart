import p16_img from './k_16.jpg'
import p18_img from './m_2.jpg'
import p35_img from './w_3.jpg'
import p9_img from './k_9.jpg'

let new_collections = [
    {
      id: 9,
      name: "Kids Printed Summer Dress",
      category: "kids",
      image: p9_img,
      new_price: 48.0,
      old_price: 80.0,
    },
      {
        id: 16,
        name: "Kids Full Zip Jacket",
        category: "kids",
        image: p16_img,
        new_price: 62.0,
        old_price: 100.0,
      },
        {
          id: 18,
          name: "Men Solid Bomber Jacket",
          category: "men",
          image: p18_img,
          new_price: 95.0,
          old_price: 140.0,
        },
          {
            id: 35,
            name: "Women Maxi Evening Gown",
            category: "women",
            image: p35_img,
            new_price: 150.0,
            old_price: 220.0,
          }
];
export default new_collections;