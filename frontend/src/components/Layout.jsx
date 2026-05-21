import { Outlet, NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <NavLink to="/" className="logo">
          Mus<span>ic</span>Car
        </NavLink>
        <nav className="nav">
          {[
            { to: "/", end: true, label: "Главная" },
            { to: "/catalog", label: "Каталог" },
            { to: "/about", label: "О компании" },
            { to: "/contacts", label: "Связаться" },
          ].map(({ to, end, label }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `nav__link${isActive ? " nav__link--active" : ""}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© 2026 MusicCar — магазин автозвука</p>
      </div>
    </footer>
  );
}

export default function Layout() {
  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: "100vh" }}>
      <Header />
      <div style={{ flex: 1 }}>
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
