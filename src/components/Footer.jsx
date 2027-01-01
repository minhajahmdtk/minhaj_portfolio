import Container from "./Container.jsx";
import { navigation, navigationLink } from "./Navbar.jsx";
import { profile } from "../data/profile.js";

export default function Footer() {
  return (
    <footer className="relative z-10 bg-black/40 py-6 font-montserrat" id="footer">
      <Container className="text-center">
        <nav aria-label="Footer navigation">
          <ul className="mb-4 flex flex-wrap items-center justify-center gap-2">
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <a className={`${navigationLink} px-4`} href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-white/65">Copyright © {new Date().getFullYear()} {profile.name}. All Rights Reserved.</p>
      </Container>
    </footer>
  );
}
