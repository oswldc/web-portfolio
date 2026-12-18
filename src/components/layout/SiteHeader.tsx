import ScrollProgress from '../feedback/ScrollProgress'

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Works', href: '#works' },
  { label: 'Playground', href: '#playground' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
]

function SiteHeader() {
  return (
    <header className="site-header">
      <a href="#home" className="site-logo">
        OSWALDO<span>®</span>
      </a>

      <nav aria-label="Main navigation">
        {navigation.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <span className="header-status">
        <span className="status-dot" />
        Available for opportunities
      </span>

      <ScrollProgress />
    </header>
  )
}

export default SiteHeader