import { Link } from "react-router-dom";
import Typewriter from "../components/Typewriter.jsx";
import { owner, typingLines } from "../data/site.js";

const avatarSrc = `${import.meta.env.BASE_URL}avatar.jpg`;

export default function Home() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="hero-kicker">Hi There! <span className="wave">👋🏻</span></p>
        <h1>
          I'M <span>{owner.name.toUpperCase()}</span>
        </h1>
        <p className="hero-type">
          <Typewriter words={typingLines} />
        </p>
        <p className="hero-lead">
          อายุ {owner.age} ปี จาก{owner.location} · กำลังฝึกเขียนโค้ด
          <br />
          {owner.tagline}
        </p>
        <div className="hero-actions">
          <Link className="btn primary" to="/projects">
            ดูโปรเจกต์
          </Link>
          <Link className="btn ghost" to="/about">
            เกี่ยวกับฉัน
          </Link>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-orbit" aria-hidden="true" />
        <img src={avatarSrc} alt={`รูปโปรไฟล์ของ ${owner.name}`} />
      </div>
    </section>
  );
}
