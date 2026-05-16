import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: "100vh" }}>
      <header className="header">
        <div className="container header__inner">
          <NavLink to="/" className="logo">
            Mus<span>ic</span>Car
          </NavLink>
          <nav className="nav">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `nav__link${isActive ? " nav__link--active" : ""}`
              }
            >
              Главная
            </NavLink>
            <NavLink
              to="/catalog"
              className={({ isActive }) =>
                `nav__link${isActive ? " nav__link--active" : ""}`
              }
            >
              Каталог
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `nav__link${isActive ? " nav__link--active" : ""}`
              }
            >
              О компании
            </NavLink>
            <NavLink
              to="/contacts"
              className={({ isActive }) =>
                `nav__link${isActive ? " nav__link--active" : ""}`
              }
            >
              Связаться
            </NavLink>
          </nav>
        </div>
      </header>

      <div style={{ flex: 1 }}>
        <Outlet />
      </div>

      <footer className="footer">
        <div className="container footer__inner">
          <p>© 2026 MusicCar — магазин автозвука</p>
        </div>
      </footer>
    </div>
  );
}
