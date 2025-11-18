import './Header.css'
import { NavLink, useNavigate, useSearchParams } from 'react-router'
import  LogoWhite from '../assets/images/logo-white.png'
import  MLogoWhite from '../assets/images/mobile-logo-white.png'
import { useState } from 'react';

export function Header({ cart }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const searchText = searchParams.get('search');
  const [search, setSearch] = useState(searchText || '');

  let totalQuantity = 0;
  cart.forEach((cartItem) => {
    totalQuantity += cartItem.quantity
  })

  const navigateSearch = () => {
    navigate(`/?search=${search}`)
  }

  const setQuerySearch = (event) => {
    setSearch(event.target.value)
  }

  return (
    <>
      <div className="header">
        <div className="left-section">
          <NavLink to="/" className="header-link">
            <img className="logo"
              data-testid="header-logo"
              src={LogoWhite}/>
            <img className="mobile-logo"
              data-testid="header-mobile-logo"
              src={MLogoWhite} />
          </NavLink>
        </div>

        <div className="middle-section">
          <input className="search-bar" type="text" placeholder="Search"
            value={search}
            onChange={setQuerySearch}
            data-testid="header-search-bar"
          />

          <button className="search-button"
            data-testid="header-search-button"
            onClick={navigateSearch}
          >
            <img className="search-icon" src="images/icons/search-icon.png" />
          </button>
        </div>

        <div className="right-section">
          <NavLink className="orders-link header-link" to="/orders" data-testid="header-orders-link">

            <span className="orders-text">Orders</span>
          </NavLink>

          <NavLink className="cart-link header-link" to="/checkout" data-testid="header-cart-link">
            <img className="cart-icon" src="images/icons/cart-icon.png" />
            <div className="cart-quantity">{totalQuantity}</div>
            <div className="cart-text">Cart</div>
          </NavLink>
        </div>
      </div>
    </>
  )
}