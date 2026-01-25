import './Hero.css'
import heros from '../assets/hero.png'
const Hero = () => {
    return (
        <div className='container' id='hero'>
            <div className="row" id='hero-con'>
                <div className="col">
                    <p>Your Dream Dress </p>
                    <p>Now on Sale </p>
                    <button>Check Now</button>
                </div>
            </div>
            <div className="row">
                <div className="col">
                    <img src={heros} alt="" className='hero-img' />
                </div>
            </div>
        </div>
    )
}

export default Hero
