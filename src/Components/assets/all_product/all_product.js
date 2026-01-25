import p1_img from './k_1.jpg'
import p2_img from './k_2.jpg'
import p3_img from './k_3.jpg'
import p4_img from './k_4.jpg'
import p5_img from './k_5.jpg'
import p6_img from './k_6.jpg'
import p7_img from './k_7.jpg'
import p8_img from './k_8.jpg'
import p9_img from './k_9.jpg'
import p10_img from './k_10.jpg'
import p11_img from './k_11.jpg'
import p12_img from './k_12.jpg'
import p13_img from './k_13.jpg'
import p14_img from './k_14.jpg'
import p15_img from './k_15.jpg'
import p16_img from './k_16.jpg'
import p17_img from './m_1.jpg'
import p18_img from './m_2.jpg'
import p19_img from './m_3.jpg'
import p20_img from './m_4.jpg'
import p21_img from './m_5.jpg'
import p22_img from './m_6.jpg'
import p23_img from './m_7.jpg'
import p24_img from './m_8.jpg'
import p25_img from './m_9.jpg'
import p26_img from './m_10.jpg'
import p27_img from './m_11.jpg'
import p28_img from './m_12.jpg'
import p29_img from './m_13.jpg'
import p30_img from './m_14.jpg'
import p31_img from './m_15.jpg'
import p32_img from './m_16.jpg'
import p33_img from './w_1.jpg'
import p34_img from './w_2.jpg'
import p35_img from './w_3.jpg'
import p36_img from './w_4.jpg'
import p37_img from './w_5.jpg'
import p38_img from './w_6.jpg'
import p39_img from './w_7.jpg'
import p40_img from './w_8.jpg'
import p41_img from './w_9.jpg'
import p42_img from './w_10.jpg'
import p43_img from './w_11.jpg'
import p44_img from './w_12.jpg'
import p45_img from './w_13.jpg'
import p46_img from './w_14.jpg'
import p47_img from './w_15.jpg'
import p48_img from './w_16.jpg'

let all_product = [
  // 🧒 Kids (k_1 → k_16)
  {
    id: 1,
    name: "Kids Cotton Striped T-Shirt",
    category: "kids",
    image: p1_img,
    new_price: 40.0,
    old_price: 65.0,
  },
  {
    id: 2,
    name: "Kids Denim Jacket",
    category: "kids",
    image: p2_img,
    new_price: 55.0,
    old_price: 90.0,
  },
  {
    id: 3,
    name: "Kids Printed Hoodie",
    category: "kids",
    image: p3_img,
    new_price: 45.0,
    old_price: 75.0,
  },
  {
    id: 4,
    name: "Kids Cotton Shorts",
    category: "kids",
    image: p4_img,
    new_price: 30.0,
    old_price: 55.0,
  },
  {
    id: 5,
    name: "Kids Full Sleeve Sweatshirt",
    category: "kids",
    image: p5_img,
    new_price: 50.0,
    old_price: 85.0,
  },
  {
    id: 6,
    name: "Kids Casual Polo Shirt",
    category: "kids",
    image: p6_img,
    new_price: 42.0,
    old_price: 70.0,
  },
  {
    id: 7,
    name: "Kids Cotton Joggers",
    category: "kids",
    image: p7_img,
    new_price: 38.0,
    old_price: 65.0,
  },
  {
    id: 8,
    name: "Kids Lightweight Jacket",
    category: "kids",
    image: p8_img,
    new_price: 60.0,
    old_price: 95.0,
  },
  {
    id: 9,
    name: "Kids Printed Summer Dress",
    category: "kids",
    image: p9_img,
    new_price: 48.0,
    old_price: 80.0,
  },
  {
    id: 10,
    name: "Kids Colorblocked Sweatshirt",
    category: "kids",
    image: p10_img,
    new_price: 52.0,
    old_price: 90.0,
  },
  {
    id: 11,
    name: "Kids Casual Cotton Pants",
    category: "kids",
    image: p11_img,
    new_price: 44.0,
    old_price: 75.0,
  },
  {
    id: 12,
    name: "Kids Stylish Hoodie",
    category: "kids",
    image: p12_img,
    new_price: 58.0,
    old_price: 95.0,
  },
  {
    id: 13,
    name: "Kids Printed Shirt",
    category: "kids",
    image: p13_img,
    new_price: 36.0,
    old_price: 60.0,
  },
  {
    id: 14,
    name: "Kids Cotton Skirt",
    category: "kids",
    image: p14_img,
    new_price: 33.0,
    old_price: 55.0,
  },
  {
    id: 15,
    name: "Kids Graphic Tee",
    category: "kids",
    image: p15_img,
    new_price: 28.0,
    old_price: 50.0,
  },
  {
    id: 16,
    name: "Kids Full Zip Jacket",
    category: "kids",
    image: p16_img,
    new_price: 62.0,
    old_price: 100.0,
  },

  // 👨 Men (m_1 → m_16)
  {
    id: 17,
    name: "Men Slim Fit Casual Shirt",
    category: "men",
    image: p17_img,
    new_price: 80.0,
    old_price: 120.0,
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
    id: 19,
    name: "Men Formal White Shirt",
    category: "men",
    image: p19_img,
    new_price: 70.0,
    old_price: 110.0,
  },
  {
    id: 20,
    name: "Men Casual Round Neck Tee",
    category: "men",
    image: p20_img,
    new_price: 45.0,
    old_price: 75.0,
  },
  {
    id: 21,
    name: "Men Denim Jacket",
    category: "men",
    image: p21_img,
    new_price: 120.0,
    old_price: 180.0,
  },
  {
    id: 22,
    name: "Men Striped Polo T-Shirt",
    category: "men",
    image: p22_img,
    new_price: 55.0,
    old_price: 85.0,
  },
  {
    id: 23,
    name: "Men Slim Fit Jeans",
    category: "men",
    image: p23_img,
    new_price: 95.0,
    old_price: 150.0,
  },
  {
    id: 24,
    name: "Men Checked Casual Shirt",
    category: "men",
    image: p24_img,
    new_price: 75.0,
    old_price: 120.0,
  },
  {
    id: 25,
    name: "Men Hooded Sweatshirt",
    category: "men",
    image: p25_img,
    new_price: 85.0,
    old_price: 130.0,
  },
  {
    id: 26,
    name: "Men Cotton Kurta",
    category: "men",
    image: p26_img,
    new_price: 65.0,
    old_price: 100.0,
  },
  {
    id: 27,
    name: "Men Casual Shorts",
    category: "men",
    image: p27_img,
    new_price: 50.0,
    old_price: 85.0,
  },
  {
    id: 28,
    name: "Men Full Sleeve Henley",
    category: "men",
    image: p28_img,
    new_price: 68.0,
    old_price: 110.0,
  },
  {
    id: 29,
    name: "Men Stylish Blazer",
    category: "men",
    image: p29_img,
    new_price: 150.0,
    old_price: 220.0,
  },
  {
    id: 30,
    name: "Men Cotton Track Pants",
    category: "men",
    image: p30_img,
    new_price: 60.0,
    old_price: 95.0,
  },
  {
    id: 31,
    name: "Men Sleeveless Gym Vest",
    category: "men",
    image: p31_img,
    new_price: 35.0,
    old_price: 60.0,
  },
  {
    id: 32,
    name: "Men Lightweight Windbreaker",
    category: "men",
    image: p32_img,
    new_price: 110.0,
    old_price: 160.0,
  },

  // 👩 Women (w_1 → w_16)
  {
    id: 33,
    name: "Women Floral Print Dress",
    category: "women",
    image: p33_img,
    new_price: 70.0,
    old_price: 110.0,
  },
  {
    id: 34,
    name: "Women Peplum Hem Blouse",
    category: "women",
    image: p34_img,
    new_price: 65.0,
    old_price: 100.0,
  },
  {
    id: 35,
    name: "Women Maxi Evening Gown",
    category: "women",
    image: p35_img,
    new_price: 150.0,
    old_price: 220.0,
  },
  {
    id: 36,
    name: "Women Sleeveless Summer Top",
    category: "women",
    image: p36_img,
    new_price: 55.0,
    old_price: 90.0,
  },
  {
    id: 37,
    name: "Women Embroidered Kurti",
    category: "women",
    image: p37_img,
    new_price: 80.0,
    old_price: 120.0,
  },
  {
    id: 38,
    name: "Women Casual Hoodie",
    category: "women",
    image: p38_img,
    new_price: 72.0,
    old_price: 110.0,
  },
  {
    id: 39,
    name: "Women Silk Saree",
    category: "women",
    image: p39_img,
    new_price: 200.0,
    old_price: 300.0,
  },
  {
    id: 40,
    name: "Women Casual Jumpsuit",
    category: "women",
    image: p40_img,
    new_price: 95.0,
    old_price: 150.0,
  },
  {
    id: 41,
    name: "Women Cotton Leggings",
    category: "women",
    image: p41_img,
    new_price: 40.0,
    old_price: 65.0,
  },
  {
    id: 42,
    name: "Women Ruffled Skirt",
    category: "women",
    image: p42_img,
    new_price: 60.0,
    old_price: 95.0,
  },
  {
    id: 43,
    name: "Women Party Wear Top",
    category: "women",
    image: p43_img,
    new_price: 75.0,
    old_price: 120.0,
  },
  {
    id: 44,
    name: "Women Winter Coat",
    category: "women",
    image: p44_img,
    new_price: 180.0,
    old_price: 250.0,
  },
  {
    id: 45,
    name: "Women Off-Shoulder Blouse",
    category: "women",
    image: p45_img,
    new_price: 65.0,
    old_price: 100.0,
  },
  {
    id: 46,
    name: "Women Long Sleeve Cardigan",
    category: "women",
    image: p46_img,
    new_price: 85.0,
    old_price: 130.0,
  },
  {
    id: 47,
    name: "Women Designer Lehenga",
    category: "women",
    image: p47_img,
    new_price: 220.0,
    old_price: 320.0,
  },
  {
    id: 48,
    name: "Women Casual Tunic",
    category: "women",
    image: p48_img,
    new_price: 70.0,
    old_price: 110.0,
  },
];

export default all_product;
