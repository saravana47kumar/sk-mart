import './Marquee.css'
import p_1 from '../assets/partners/p-1.png'
import p_2 from '../assets/partners/p-2.png'
import p_3 from '../assets/partners/p-3.png'
import p_4 from '../assets/partners/p-4.png'
import p_5 from '../assets/partners/p-5.png'
import p_6 from '../assets/partners/p-6.png'
import p_7 from '../assets/partners/p-7.png'
import p_8 from '../assets/partners/p-8.png'
import p_9 from '../assets/partners/p-9.png'
const Marquee = () => {
  return (
    <div class="container text-center partners-section" id='marquee'>
  <h2 class="mb-4">Our Partners</h2>
  <div class="partners-track">
    <img src={p_1} alt="Partner 1"/>
    <img src={p_2} alt="Partner 2"/>
    <img src={p_3} alt="Partner 3"/>
    <img src={p_4} alt="Partner 4"/>
    <img src={p_5} alt="Partner 5"/>
    <img src={p_6}alt="Partner 6"/>
    <img src={p_7} alt="Partner 7"/>
    <img src={p_8} alt="Partner 8"/>
    <img src={p_9} alt="Partner 9"/>
    <img src={p_1} alt="Partner 1"/>
    <img src={p_2} alt="Partner 2"/>
    <img src={p_3} alt="Partner 3"/>
  </div>
</div>
  )
}

export default Marquee
