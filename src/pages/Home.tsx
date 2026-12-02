import { useState } from "react";
import type { FormEvent } from "react";
import Container from "../components/ui/Container";
import SectionHead from "../components/ui/SectionHead";
import { CheckIcon } from "../components/ui/Icons";
import {
  AREAS, CHIPS, FORM_SERVICES, NUM, PHONE_DISPLAY, SERVICES, STATS, STEPS, WHY,
} from "../data/site";
import type { Service } from "../data/site";
import { btnGreen, field } from "../lib/styles";
import WhatsAppButton from "../components/layout/WhatsAppButton";
import Footer from "../components/layout/Footer";
import Reels from "../components/sections/Reels";
import Header from "../components/layout/Header";
import heroImage from "../assets/hero-1.jpg";
import logo from "../assets/logo-1.png";

// show the Maintanso logo as a small badge on every work photo
const SHOW_LOGO_ON_WORK = true;

const btnOutlineLight =
  "inline-flex items-center gap-2.5 px-[26px] py-3.5 rounded-xl font-bold text-[15px] cursor-pointer border-[1.5px] border-solid border-brand/40 bg-white/60 text-brand transition duration-200 hover:-translate-y-0.5 hover:bg-white";

function Hero() {
  return (
    <div className="relative overflow-hidden bg-linear-to-br from-[#EAF3FF] via-[#DCEBFD] to-[#C9DFFA] pt-[56px] pb-[150px] text-navy lg:pt-[72px]">
      {/* soft background shapes */}
      <div className="pointer-events-none absolute -left-24 -top-24 size-[360px] rounded-full bg-white/60 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-32 right-0 size-[420px] rounded-full bg-brand/10 blur-3xl" />

      <Container className="relative grid items-center gap-[60px] lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <div className="mb-[26px] inline-flex items-center gap-2.5 rounded-full border border-brand/20 bg-white px-4 py-2 text-sm font-semibold text-brand shadow-sm">
            <i className="size-[9px] rounded-full bg-leaf" />
            Serving Kozhikode and nearby
          </div>
          <h1 className="text-[clamp(40px,5.8vw,74px)] font-extrabold text-navy">
            Build it, fix it, finish it. <em className="not-italic text-brand">One call for every job.</em>
          </h1>
          <p className="mt-6 mb-[34px] max-w-[540px] text-[19px] text-mute">
            Maintanso brings construction, interiors, painting, electrical, plumbing and cleaning together under
            one trusted team in Kozhikode.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <a className={btnGreen} href="#contact">Get a free quote</a>
            <a className={btnOutlineLight} href="#services">Explore services</a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[520px]">
          {/* offset frame behind the image */}
          <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-[999px] rounded-b-[28px] bg-brand/15" />
          <img
            src={heroImage}
            alt="Maintanso team at work"
            className="relative aspect-[4/5] max-h-[560px] w-full rounded-t-[999px] rounded-b-[28px] object-cover shadow-[0_30px_70px_-30px_rgba(6,33,79,.55)]"
          />
          {/* floating rating card */}
          <div className="absolute -left-3 bottom-8 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_20px_40px_-20px_rgba(6,33,79,.5)] sm:-left-8">
            <b className="font-hd text-2xl font-extrabold text-leaf">4.9/5</b>
            <span className="text-sm font-semibold leading-tight text-mute">
              2,400+ jobs
              <br />
              completed
            </span>
          </div>
        </div>
      </Container>
    </div>
  );
}

function QuickBar() {
  return (
    <Container className="relative z-[2] -mt-20">
      <div className="rounded-[22px] border border-line bg-white px-7 py-[26px] shadow-[0_30px_70px_-30px_rgba(6,33,79,.45)]">
        <p className="mb-3.5 mt-0 font-hd font-bold">All work, one click. Pick what you need:</p>
        <div className="flex flex-wrap gap-2.5">
          {CHIPS.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="rounded-full bg-mist px-[18px] py-2.5 text-[15px] font-semibold text-brand transition hover:bg-brand hover:text-white"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </Container>
  );
}

function ServiceCard({ s }: { s: Service }) {
  const msg = encodeURIComponent(`Hi Maintanso, I need ${s.title} service in Kozhikode.`);
  return (
    <article
      id={s.id}
      className="flex flex-col overflow-hidden rounded-[22px] border border-line bg-white transition duration-300 hover:-translate-y-[5px] hover:shadow-[0_24px_50px_-28px_rgba(6,33,79,.5)]"
    >
      <img
        src={s.image}
        alt={`${s.title} service by Maintanso`}
        loading="lazy"
        className="aspect-[4/3] w-full object-cover"
        style={{ objectPosition: s.position }}
      />
      <div className="flex flex-1 flex-col p-[26px]">
        <h3 className="mb-2 text-[23px] text-navy">{s.title}</h3>
        <p className="mb-4 mt-0 text-[15.5px] text-mute">{s.desc}</p>
        <ul className="mb-5 grid list-none gap-[7px] p-0 text-[15px] font-medium">
          {s.points.map((p) => (
            <li key={p} className="flex gap-2.5">
              <span className="mt-2.5 size-[7px] flex-none rounded-full bg-leaf" />
              {p}
            </li>
          ))}
        </ul>
        <a
          className="mt-auto text-[15px] font-bold text-leaf"
          href={`https://wa.me/${NUM}?text=${msg}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ask about {s.title.toLowerCase()}
        </a>
      </div>
    </article>
  );
}

function Services() {
  return (
    <section id="services" className="py-24">
      <Container>
        <SectionHead
          title="Nine services, one accountable team"
          note="Single point of contact, fixed quotes and a 90-day warranty on completed work."
        />
        <div className="grid gap-[26px] sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <ServiceCard key={s.id} s={s} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function Numbers() {
  return (
    <div className="bg-brand py-[60px] text-white">
      <Container className="grid grid-cols-2 gap-6 text-left md:grid-cols-4">
        {STATS.map(([n, label]) => (
          <div key={label}>
            <b className="block font-hd text-[clamp(38px,5vw,60px)] font-extrabold tracking-[-0.03em]">{n}</b>
            <span className="font-medium text-[#C5D7F5]">{label}</span>
          </div>
        ))}
      </Container>
    </div>
  );
}

function Gallery() {
  return (
    <section id="work" className="bg-mist py-24">
      <Container>
        <SectionHead title="Recent work across Kozhikode" note="A look at the trades we handle for homes, offices and sites." />
        <div className="grid grid-cols-2 gap-[18px] lg:grid-cols-3 lg:gap-[26px]">
          {SERVICES.map((s) => (
            <figure key={s.id} className="group relative m-0 aspect-[4/5] overflow-hidden rounded-[20px] bg-white">
              <img
                src={s.image}
                alt={`${s.title} work by Maintanso`}
                loading="lazy"
                className="size-full object-cover transition duration-500 group-hover:scale-105"
                style={{ objectPosition: "50% 35%" }}
              />
              {SHOW_LOGO_ON_WORK && (
                <img
                  src={logo}
                  alt=""
                  className="absolute left-3 top-3 h-7 w-auto rounded-md bg-white/90 px-2 py-1 shadow-sm"
                />
              )}
              <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-navy/85 to-transparent px-5 pb-4 pt-14 font-hd text-lg font-bold text-white">
                {s.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="py-24">
      <Container>
        <SectionHead title="From first message to finished job" note="You always know who is coming, when, and what it costs." />
        <div className="grid gap-[26px] sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([title, text], i) => (
            <div key={title} className="border-t-[3px] border-leaf pt-[22px]">
              <b className="font-hd text-[40px] font-extrabold text-leaf">{i + 1}</b>
              <h3 className="mb-2 mt-1.5 text-[21px] text-navy">{title}</h3>
              <p className="m-0 text-[15.5px] text-mute">{text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function WhyAndAreas() {
  return (
    <section id="areas" className="pb-24">
      <Container className="grid items-start gap-[60px] lg:grid-cols-2">
        <div>
          <h2 className="max-w-[640px] text-[clamp(30px,4vw,50px)] font-extrabold text-navy">
            Why Kozhikode trusts Maintanso
          </h2>
          <div className="mt-[30px] grid gap-[22px]">
            {WHY.map(([title, text]) => (
              <div key={title} className="flex gap-4">
                <CheckIcon />
                <p className="m-0">
                  <b className="block text-lg text-navy">{title}</b>
                  <span className="text-[15.5px] text-mute">{text}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[28px] bg-navy p-10 text-white">
          <h3 className="mb-2 text-[26px]">Areas we serve</h3>
          <p className="mb-[22px] mt-0 text-[#B6C7E6]">Visits across Kozhikode city and surrounding towns.</p>
          <div className="flex flex-wrap gap-2.5">
            {AREAS.map((a) => (
              <span key={a} className="rounded-full bg-white/10 px-4 py-[9px] text-[14.5px] font-semibold">
                {a}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(FORM_SERVICES[0]);
  const [message, setMessage] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = `Hi Maintanso, I am ${name} (${phone}). Service: ${service}. ${message}`;
    window.open(`https://wa.me/${NUM}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <section id="contact" className="pb-24">
      <Container>
        <div className="grid gap-[50px] rounded-[32px] bg-linear-125 from-brand to-navy p-[34px_24px] text-white lg:grid-cols-2 lg:p-14">
          <div>
            <h2 className="max-w-[640px] text-[clamp(30px,4vw,50px)] font-extrabold text-white">
              Tell us about your project
            </h2>
            <p className="mb-0 mt-[18px] text-[#C0D1EE]">
              Send your details and we will reply on WhatsApp with next steps and a free quote.
            </p>
            <p className="mb-0 mt-[26px] font-bold text-white">
              Call: {PHONE_DISPLAY}
              <br />
              Kozhikode, Kerala
            </p>
          </div>
          <form onSubmit={onSubmit} className="grid gap-[13px]">
            <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" aria-label="Your name" className={field} />
            <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone number" aria-label="Phone number" className={field} />
            <select value={service} onChange={(e) => setService(e.target.value)} aria-label="Service" className={field}>
              {FORM_SERVICES.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Describe the work (location, size, timeline)" aria-label="Project details" className={`${field} min-h-[90px] resize-y`} />
            <button type="submit" className={`${btnGreen} justify-center`}>
              Send on WhatsApp
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <QuickBar />
        <Services />
        <Numbers />
        <Gallery />
        <Reels />
        <Process />
        <WhyAndAreas />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}