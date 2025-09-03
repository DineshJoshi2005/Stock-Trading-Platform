import React from 'react'

function Educations() {
    return ( 
        <div className='container p-5'>
            <div className='row'>
                <div className='col-6'>
                    <img src='media/images/education.svg' alt='Education_image' style={{width: "80%"}}/>
                </div>
                <div className='col-6 mt-5'>
                    <h2 className='mb-5 fs-3'>Free and open market education</h2>
                    <p>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                    <a href='https://kite-demo.zerodha.com/dashboard' className='' style={{ textDecoration: "none" }}> Varsity &nbsp;<i className="fa-solid fa-arrow-right"></i></a>
                    <p className='mt-3'>TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
                    <a href='https://kite-demo.zerodha.com/dashboard' className='' style={{ textDecoration: "none" }}> TradingQ&A &nbsp;<i className="fa-solid fa-arrow-right"></i></a>
                </div>
            </div>
        </div>
    );
}

export default Educations;