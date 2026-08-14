export function SiteHeader({ identity, navigation }) {
  return (
    <header className="site-header">
      <div className="site-header__inner shell">
        <a className="wordmark" href="#top" aria-label={`${identity.name} 首页`}>
          <span className="wordmark__cn">{identity.name}</span>
          <span className="wordmark__en">{identity.romanizedName}</span>
        </a>

        <p className="site-header__role">{identity.roleLine}</p>

        <nav className="site-nav" aria-label="主导航">
          {navigation.map((item) => (
            <a href={item.href} key={item.href} aria-label={item.label}>
              {item.shortLabel}
            </a>
          ))}
        </nav>

        <a className="header-contact" href="#contact">
          联系 / CONTACT
        </a>
      </div>
    </header>
  );
}
