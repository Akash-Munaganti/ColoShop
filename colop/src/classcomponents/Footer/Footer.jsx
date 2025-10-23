import './Footer.css'
import React  from 'react'
class Footer extends React.Component{
    render(){
        return <footer>
            <div className='foot'>
                <li>Blog</li>
                <li>FAQ'S</li>
                <li>Contact Us</li>
            </div>
            <p className='paraffot'>©2018 All Rights Reserverd. Made with  by Colorlib & distributed by ThemeWagon</p>
        </footer>
    }
}
export default Footer