import React from 'react'
function Hero() {
    return (
        <div className='container mt-5 border-bottom mb-5'>
            <div className='row text-center p-5'>
                <h1 className='fs-3'>Zerodha Products</h1>
                <p className='text-muted'>Sleek, modern, and intuitive trading platforms</p>
                <p className='mb-5'>Check out our <a href='' style={{textDecoration: "none"}}>investment offerings <i className="fa-solid fa-arrow-right"></i></a></p>
            </div>
        </div>
    );
}

export default Hero;