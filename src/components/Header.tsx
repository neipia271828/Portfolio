import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import styles from "../styles/Header.module.css"

type Props = {
  currentPage: string;
  transparent?: boolean;
}

function Header(props: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!props.transparent) return
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [props.transparent])

  // Close menu on route change (resize)
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 768) setMenuOpen(false) }
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  const headerClass = !props.transparent
    ? styles.header
    : scrolled
      ? `${styles.headerTransparent} ${styles.scrolled}`
      : styles.headerTransparent

  const navLinks = [
    { to: "/", icon: "home", label: "Home" },
    { to: "/about", icon: "person", label: "About" },
    { to: "/projects", icon: "note", label: "Projects" },
    { to: "/articles", icon: "article", label: "Articles" },
    { to: "/links", icon: "link", label: "Links" },
  ]

  return (
    <>
      <header className={headerClass}>
        <div className={styles.left}>
          <h1 className={styles.pageTitle}>{props.currentPage}</h1>
        </div>

        <div className={styles.center}>
          <nav>
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                <div className={styles.headerelement}>
                  <div className={styles.icons}>
                    <span className="material-icons">{link.icon}</span>
                  </div>
                  {link.label}
                </div>
              </Link>
            ))}
          </nav>
        </div>

        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="メニューを開く"
          aria-expanded={menuOpen}
        >
          <span className={`${styles.hamburgerLine} ${menuOpen ? styles.hamburgerOpen : ""}`} />
        </button>

        <div className={styles.right} />
      </header>

      {menuOpen && (
        <div className={styles.mobileOverlay} onClick={() => setMenuOpen(false)}>
          <nav
            className={styles.mobileNav}
            onClick={(e) => e.stopPropagation()}
          >
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={styles.mobileLink}
                onClick={() => setMenuOpen(false)}
              >
                <span className="material-icons">{link.icon}</span>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  )
}

export default Header
