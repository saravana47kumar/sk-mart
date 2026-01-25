import './Carousel.css'
import image_1 from '../assets/carosal/img_1.jpg'
import image_2 from '../assets/carosal/men_2.jpg'
import image_3 from '../assets/carosal/img_3.jpg'
import image_4 from '../assets/carosal/img_4.jpg'
import image_5 from '../assets/carosal/img_5.jpg'
const MyCarousel = () => {
    return (
        <>
            <div id="carouselExampleControls" class="carousel slide" data-bs-ride="carousel">
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img src={image_1} class="d-block w-100" alt="..." />
                    </div>
                    <div className="carousel-item">
                        <img src={image_2} class="d-block w-100 " alt="..." />
                    </div>
                    <div className="carousel-item">
                        <img src={image_3} class="d-block w-100 " alt="..." />
                    </div>
                    <div className="carousel-item">
                        <img src={image_4} class="d-block w-100 " alt="..." />
                    </div>
                    <div className="carousel-item">
                        <img src={image_5} class="d-block w-100 " alt="..." />
                    </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>

            
        </>
    )
}

export default MyCarousel
