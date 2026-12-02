import Container from "../ui/Container";
import { NAV, PHONE_LINK } from "../../data/site";
import { btnGreen } from "../../lib/styles";
import logo from "../../assets/logo-1.png";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/90 backdrop-blur-md">
      <Container className="flex h-[76px] items-center justify-between gap-[18px]">
        <a href="#top" aria-label="Maintanso home">
          <img className="block h-[46px] w-auto" src={logo} alt="Maintanso, Excellence in Every Detail" />
        </a>
        <nav aria-label="Main" className="hidden gap-7 text-[15px] font-semibold text-mute md:flex">
          {NAV.map(([href, label]) => (
            <a key={href} href={href} className="hover:text-brand">
              {label}
            </a>
          ))}
        </nav>
        <a className={btnGreen} href={PHONE_LINK}>
          Call now
        </a>
      </Container>
    </header>
  );
}