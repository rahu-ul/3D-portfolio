import { SITE } from '../../config/site'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__row">
        <p>
          © {new Date().getFullYear()} {SITE.name}
        </p>
        <p className="mono footer__stack">React · TypeScript · Three.js</p>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  )
}
