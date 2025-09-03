import React from 'react'

function Awards() {
    return ( 
        <div className='container mt-5'>
            <div className='row'>
                <div className='col-6 p-5'>
                    <img src='media/images/largestBroker.svg' alt=''/>
                </div>
                <div className='col-6 p-5 mt-5'>
                    <h1 className='fs-2'>Largest Broker in India</h1>
                    <p className='mb-5'>2+ million zerodha clients contribute to ove 15% of all retail order volume in India daily by trading and investing in: </p>
                    <div className='row'>
                        <div className='col-6'>
                            <ul>
                                <li>
                                    <p>Futures and options</p>
                                </li>
                                <li>
                                    <p>Comodity derivatives</p>
                                </li>
                                <li>
                                    <p>Currency derivatives</p>
                                </li>
                            </ul>
                        </div>
                        <div className='col-6'>
                            <ul>
                                <li>
                                    <p>Stocks & IPO</p>
                                </li>
                                <li>
                                    <p>Direct mututal funds</p>
                                </li>
                                <li>
                                    <p>Bonds and Govt. Securities</p>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <img src='media\images\pressLogos.png' alt='' style={{width: "90%"}} />
                </div>
            </div>
        </div>
    );
}

export default Awards;