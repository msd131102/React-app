import React from "react";
import swiggy from "../images/swiggy.webp";
import zomato from "../images/zomato.webp";
import kfc from "../images/kfc_png.webp";
const Hero = () => {
    return (
        <div className="hero">
            <div className="left">
                <span className="tittle">TASTE THE BEST KF CHICKEN</span>
                <p>Experience the irresistible flavors of our crispy, juicy KF Chicken. Made with a secret blend of herbs and spices, our chicken is cooked to perfection, delivering a mouthwatering taste that will keep you coming back for more. Whether you prefer it spicy or mild, our KF Chicken is sure to satisfy your cravings and leave you wanting more.</p>
                <div className="btns">
                    <button className="btn1">ODER NOW</button>
                    <button className="btn2">KFC CHIKEN</button>
                </div>
                <div>
                    <span className="social-1">Also Availabe On</span>
                    <div className="social-icons">
                    <img src={swiggy} alt="Swiggy" /> <img src={zomato} alt="Zomato" /> </div>
                </div>
                </div>
            <div className="right">
                <img src={kfc} alt="Kfc" />
            </div>
        </div>
    )
}

export default Hero