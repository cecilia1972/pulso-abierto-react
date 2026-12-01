import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="site-header">
      <div className="container header-content">
        <Link to="/" className="brand">
          <span className="brand-icon" aria-hidden="true">
            ₿
          </span>
          <span>Pulso Abierto</span>
        </Link>

        <p className="header-label">
          Cotizaciones del mercado cripto
        </p>
      </div>
    </header>
  )
}

export default Header
