import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="intro">
      <div>
        <p className="margin-note">Skokie, Illinois</p>
        <h1 id="hero-heading">Jericho Christopher Guiang</h1>
        <p className="intro-copy">
          I’m a quality engineer at Cognizant. I write tests for web apps and APIs,
          and check how those apps feel to use with a keyboard or screen reader.
        </p>
        <div className="intro-links">
          <a className="ink-button" href="/resume.pdf">Read my resume <span aria-hidden="true">↗</span></a>
          <a className="ink-link" href="https://github.com/Jerichho">GitHub</a>
          <a className="ink-link" href="https://www.linkedin.com/in/jericho-guiang/">LinkedIn</a>
        </div>
      </div>
      <Image src="/profilepic.jpeg" alt="Jericho Christopher Guiang" width={256} height={256}
        sizes="(max-width: 639px) 90px, 220px" className="portrait" priority />
    </section>
  );
}
