// Write your JS code here
import './index.css'

const Header = () => (
  <nav className="nav-header">
    <div className="nav-content">
      <div className="nav-bar-mobile-logo-container">
        <img
          className="website-logo"
          alt="website logo"
          src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
        />
        <button type="button" className="nav-mobile-btn">
          <img
            alt="nav logout"
            className="nav-bar-img"
            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-log-out-img.png"
          />
        </button>
      </div>
      <div className="nav-content nav-bar-large-container">
        <img
          className="website-logo"
          alt="website logo"
          src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
        />
        <ul className="nav-menu">
          <li className="nav-menu-item">Home</li>
          <li className="nav-menu-item">Products</li>
          <li className="nav-menu-item">Cart</li>
        </ul>
        <button type="button" className="logout-desktop-btn">
          Logout
        </button>
      </div>
    </div>
    <div className="nav-menu-mobile">
      <ul className="nav*menu-list-mobile">
        <li className="nav-menu-item-mobile">
          <img
            alt="nav home"
            className="nav-bar-img"
            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-home-icon.png"
          />
        </li>

        <li className="nav-menu-item-mobile">
          <img
            alt="nav products"
            className="nav-bar-img"
            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-products-icon.png"
          />
        </li>

        <li className="nav-menu-item-mobile">
          <img
            alt="nav cart"
            className="nav-bar-img"
            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-cart-icon.png"
          />
        </li>
      </ul>
    </div>
  </nav>
)

export default Header
