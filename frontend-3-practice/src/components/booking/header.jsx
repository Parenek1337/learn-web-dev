export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#">
          <span className="brand-name">AUREUM</span>
          <span className="brand-sub">Онлайн-запись</span>
        </a>
        <nav className="main-nav" aria-label="Основная навигация">
          <a className="nav-link" href="#">Главная</a>
          <a className="nav-link" href="#">Услуги</a>
          <a className="nav-link nav-link--active" href="#">Запись</a>
          <a className="nav-link" href="#">Контакты</a>
        </nav>
        <a className="btn btn--ghost btn--sm" href="#">← На главную</a>
      </div>
    </header>
  );
}