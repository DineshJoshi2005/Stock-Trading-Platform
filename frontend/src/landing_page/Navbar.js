import React from 'react'
import { Link } from 'react-router-dom';
function Navbar() {
    return (
        <div>
            <nav class="navbar navbar-expand-lg border-bottom " style={{backgroundColor:"white"}}>
                <div class="container p-1">
                    <Link className='navbar-brand' to="/"><img className="ms-5 p-2" src="media/images/logo.svg" style={{ width: "50%" }} alt='logo' /></Link>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="navbarSupportedContent">
                        <form class="d-flex " role="search">
                            <ul class="navbar-nav mb-lg-0 nv">
                                <li class="nav-item">
                                    <Link class="nav-link muted" aria-current="page" to="/signup">Signup</Link>
                                </li>
                                <li class="nav-item">
                                    <Link class="nav-link muted" to="/about">About</Link>
                                </li>
                                <li class="nav-item">
                                    <Link class="nav-link muted" to="/product">Product</Link>
                                </li>
                                <li class="nav-item">
                                    <Link class="nav-link muted" to="/pricing">Pricing</Link>
                                </li>
                                <li class="nav-item">
                                    <Link class="nav-link muted" to="/support">Support</Link>
                                </li>
                            </ul>
                        </form>
                    </div>
                </div>
            </nav>
        </div>
    );
}

export default Navbar;