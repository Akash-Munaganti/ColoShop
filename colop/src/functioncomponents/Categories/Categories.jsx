import './Catego.css'
function Catego(){
    let obj=[{image:"https://coloshop-template.vercel.app/images/banner_1.jpg",cat:"WOMEN'S"},{image:"https://coloshop-template.vercel.app/images/banner_3.jpg",cat:"MEN'S"},{image:"https://coloshop-template.vercel.app/images/banner_2.jpg",cat:"ACCESSORIES"}]
    return <div className='cards'>
        {
            obj.map((value,index)=>{
                return (
                    <div className='card1' style={{
                        height:"250px",
                        width:"350px",
                         
                    backgroundImage:`url(${value.image})`,
                
                        backgroundRepeat: "no-repeat",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        display:"flex" ,
                        justifyContent: "center",
                        alignItems:"center"
                    }}>
            <div className='card-cont'>
               <p>{value.cat}</p>
            </div>
        </div>)
            })
        }
        
         {/* <div className='card2'>
            <div className='card-cont'>
               <p>ACCESSORIES'S</p>
            </div>
        </div>
         <div className='card3'>
            <div className='card-cont'>
               <p>MEN'S</p>
            </div>
        </div> */}

    </div>
}
export default Catego