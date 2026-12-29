import GithubCalendar from "../components/GithubCalendar.jsx";
import TechStack from "../components/TechStack.jsx";
import { about, owner } from "../data/site.js";

const avatarSrc = `${import.meta.env.BASE_URL}avatar.jpg`;

export default function About() {
  return (
    <div className="stack-page">
      <section className="about-hero">
        <div>
          <p className="eyebrow">About · เกี่ยวกับ</p>
          <h1>
            Let me <span>introduce</span> myself
          </h1>
          <div className="about-card">
            <p>{about.intro}</p>
            <p>{about.design}</p>
            <p className="muted">{about.english}</p>
            <dl className="fact-list">
              <div>
                <dt>Name</dt>
                <dd>{owner.name}</dd>
              </div>
              <div>
                <dt>Handle</dt>
                <dd>@{owner.handle}</dd>
              </div>
              <div>
                <dt>From</dt>
                <dd>
                  {owner.location} · {owner.locationEn}
                </dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>Thai web apps · UI · Brand</dd>
              </div>
            </dl>
          </div>
        </div>
        <div className="about-portrait">
          <img src={avatarSrc} alt={`รูปโปรไฟล์ของ ${owner.name}`} />
        </div>
      </section>

      <section>
        <div className="section-heading">
          <h2>
            Professional <span>Skillset</span>
          </h2>
          <p>เครื่องมือที่ใช้สร้างเว็บแอปและงานออกแบบ</p>
        </div>
        <TechStack />
      </section>

      <GithubCalendar username={owner.handle} />
    </div>
  );
}
