import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="header">
      <div className="header__container">
        <Link to="/" className="header__logo">
          CountryPeek
        </Link>

        <nav className="header__nav">
          <Link to="/">Home</Link>
        </nav>
      </div>
    </header>
  )
}

export default Header