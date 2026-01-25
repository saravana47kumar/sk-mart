import { useState } from 'react'
import logo from '../assets/logo/logo.png'
import './Navbar.css'
import { Link } from 'react-router-dom'
const Navbar = () => {
    const [menu, setMenu] = useState("shop");
    return (
        <>
            <nav className="navbar navbar-expand-lg  shadow-sm container-fluid " id='nav-menu'>
                <div className="container d-flex justify-content-around align-content-center">
                    {/* Left Side - Logo */}
                    <div className="logo me-2">
                        <img src={logo} alt="" className='logo' />
                    </div>
                    <a className="navbar-brand fw-bold" href="/"> Sk <span>Mart</span></a>
                    <div id='cart-ico-2'>
                    <Link to="/cart" className="btn  me-3 card-icon" > <i class="fa-solid fa-cart-shopping" ></i> </Link>
                    </div>
                    {/* Toggle for mobile */}
                    <button className="navbar-toggler d-sm-block d-md-none" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation" >
                        <span className="navbar-toggler-icon"></span> </button>
                    {/* Center - Menu */}
                    <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
                        <ul className="navbar-nav justify-content-center align-items-center">
                             <li className="nav-item mx-3 " onClick={()=>setMenu("shop")}>
                                <Link style={{ textDecoration: 'none' }} className="nav-link" to="/"> Shop {menu==="shop"?<hr/>:<></>}</Link>
                            </li>
                            <li className="nav-item mx-3 " onClick={()=>setMenu("mens")}>
                                <Link style={{ textDecoration: 'none' }} className="nav-link" to="/mens"> Men {menu==="mens"?<hr/>:<></>}</Link>
                            </li>
                            <li className="nav-item mx-3" onClick={()=>setMenu("womens")}>
                                <Link style={{ textDecoration: 'none' }} className="nav-link" to="/womens"> Women {menu==="womens"?<hr/>:<></>}</Link>
                            </li>
                            <li className="nav-item mx-3" onClick={()=>setMenu("kids")}>
                                <Link style={{ textDecoration: 'none' }} className="nav-link" to="/kids"> Kids {menu==="kids"?<hr/>:<></>}</Link>
                            </li>
                        </ul>
                    </div>
                    {/* Right Side - Cart + Login */}
                    <div className="d-flex align-items-center ">
                        <Link to="/cart" className="btn  me-3 card-icon" id='cart_1'> <i class="fa-solid fa-cart-shopping"></i> </Link>
                        <Link to="/login" className="login-btn"  style={{ textDecoration: 'none' }}>
                            <div
                                aria-label="User Login Button"
                                tabindex="0"
                                role="button"
                                class="user-profile">
                                <div class="user-profile-inner">
                                    <svg
                                        aria-hidden="true"
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                    >
                                        <g data-name="Layer 2" id="Layer_2">
                                            <path
                                                d="m15.626 11.769a6 6 0 1 0 -7.252 0 9.008 9.008 0 0 0 -5.374 8.231 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 9.008 9.008 0 0 0 -5.374-8.231zm-7.626-4.769a4 4 0 1 1 4 4 4 4 0 0 1 -4-4zm10 14h-12a1 1 0 0 1 -1-1 7 7 0 0 1 14 0 1 1 0 0 1 -1 1z"
                                            ></path>
                                        </g>
                                    </svg>
                                    <p>Log In</p>
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>
            </nav>


        </>
    )
}

export default Navbar
