import React from "react";
class TopNav extends  React.Component{
    render(){
         
        return <div>
             <div style={
            {
              display:"flex",
              justifyContent:"space-around",
              backgroundColor:"#1E1E27"

            }
        }>
            <div style={{
                color:"#B5AEC4",
                fontFamily:"Poppins, sans-serif",
                fontSize:"15px",
                padding:"15px"


            }}>
                <p>Free Shipping On All U.S Orders Over $50</p>
            </div>
            <div style={{
                display:"flex",
                listStyle:"none",
                gap:"20px",
                 color:"#B5AEC4",
                  fontFamily:"Poppins, sans-serif",
                fontSize:"15px",
                padding:"15px"
            }}>
                <li>USD</li>
                <li>English</li>
                <li>My Account</li>
               
            </div>

        </div>
        </div>
       
    }
}
export default TopNav