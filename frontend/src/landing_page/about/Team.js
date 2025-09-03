import React from 'react'

function Team() {
    return (
        <div className='container'>
            <div className='row border-top p-5 mt-5'>
                <h1 className='text-center fs-4'>People</h1>
            </div>
            <div className='row text-muted'>
                <div className='col-6 text-center'style={{paddingLeft:"100px"}}>
                    <img src="media/images/nithinKamath.jpg" style={{ borderRadius: "100%", width: "60%", margin: "0 auto" }} alt='' />
                    <h4 className='mt-4'>Nithin Kamath</h4>
                    <h6 className='mt-3'>Founder, CEO</h6>
                </div>
                <div className='col-6 mt-1 '>
                    <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>
                    <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>
                    <p>Playing basketball is his zen.</p>
                    <p>Connect on Homepage / TradingQnA / Twitter</p>
                </div>
            </div>
        </div>
    );
}

export default Team;