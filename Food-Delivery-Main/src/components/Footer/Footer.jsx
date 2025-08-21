import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
        <div className="footer-content">
            <div className="footer-content-left">
                <img src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxdxU21QDkxUrFdeZyP2JV61d4LOBE7oxu0A&s"} alt="" />
                <p>We Serves Quality Food since 2022.</p>

            </div>
            <div className="footer-content-center">
                <h2>COMPANY</h2>
                <ul>
                    <li>Deepa's Kitchen </li>
                </ul>
            </div>
            <div className="footer-content-right">
                <h2>GET IN TOUCH</h2>
                <ul>
                    <li>+91 8806741740</li>
                    <li>+91 8408088562</li>
                    <li>+91 9657621853</li>
                </ul>
            </div>
        </div>
        <hr/>

    </div>
  )
}

export default Footer
