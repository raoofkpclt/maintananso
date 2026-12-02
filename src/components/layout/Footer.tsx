import Container from "../ui/Container";
import { EMAIL, PHONE_DISPLAY, PHONE_LINK } from "../../data/site";
import logo from "../../assets/logo-1.png";

const link = "mb-2 block text-mute transition hover:text-brand";
const h4 = "mb-3.5 mt-0 font-hd text-[17px] font-bold text-navy";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white pb-7 pt-[60px] text-mute">
      <Container>
        <div className="grid grid-cols-2 gap-[34px] text-[15px] lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <img className="mb-4 h-[50px] w-auto" src={logo} alt="Maintanso" />
            <p className="m-0 max-w-[300px] text-mute">
              Construction, interiors, repairs and cleaning for homes and businesses in Kozhikode.
            </p>
          </div>
          <div>
            <h4 className={h4}>Services</h4>
            <a className={link} href="#construction">Construction</a>
            <a className={link} href="#painting">Painting</a>
            <a className={link} href="#electrical">Electrical</a>
            <a className={link} href="#plumbing">Plumbing</a>
          </div>
          <div>
            <h4 className={h4}>Company</h4>
            <a className={link} href="#work">Our work</a>
            <a className={link} href="#process">How it works</a>
            <a className={link} href="#areas">Areas served</a>
          </div>
          <div>
            <h4 className={h4}>Contact</h4>
            <a className={link} href={PHONE_LINK}>{PHONE_DISPLAY}</a>
            <a className={link} href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <span className="text-mute">Kozhikode, Kerala</span>
          </div>
        </div>
        <div className="mt-9 border-t border-line pt-5 text-sm text-mute">
          © 2026 Maintanso. Excellence in Every Detail.
        </div>
      </Container>
    </footer>
  );
}