import { useEffect, useMemo, useRef, useState } from "react";

const LEVELS = ["#3a2758", "#5b3488", "#7c3aed", "#a855f7", "#e9d5ff"];

function weekday(date) {
  return new Date(`${date}T00:00:00Z`).getUTCDay();
}

export default function GithubCalendar({ username }) {
  const [days, setDays] = useState([]);
  const [total, setTotal] = useState(null);
  const [error, setError] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`)
      .then((res) => {
        if (!res.ok) throw new Error("calendar");
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        setDays(data.contributions || []);
        setTotal(data.total?.lastYear ?? null);
      })
      .catch(() => {
        if (!cancelled) setError("โหลดปฏิทิน GitHub ไม่สำเร็จ");
      });
    return () => {
      cancelled = true;
    };
  }, [username]);

  const weeks = useMemo(() => {
    if (!days.length) return [];
    const padded = [...days];
    const lead = weekday(padded[0].date);
    for (let i = 0; i < lead; i += 1) padded.unshift(null);
    const cols = [];
    for (let i = 0; i < padded.length; i += 7) {
      cols.push(padded.slice(i, i + 7));
    }
    return cols;
  }, [days]);

  useEffect(() => {
    const node = scrollRef.current;
    if (!node) return;
    node.scrollLeft = node.scrollWidth;
  }, [weeks]);

  return (
    <section className="calendar-card">
      <div className="section-heading">
        <h2>
          Days I <span>Code</span>
        </h2>
        <p>
          กิจกรรมบน GitHub ของ @{username}
          {typeof total === "number" ? ` · ${total} contributions ในปีล่าสุด` : ""}
        </p>
      </div>
      {error ? <p className="muted">{error}</p> : null}
      {!error && !weeks.length ? <p className="muted">กำลังโหลดปฏิทิน…</p> : null}
      {weeks.length ? (
        <>
          <div className="calendar-scroll" ref={scrollRef}>
            <div
              className="calendar-grid"
              role="img"
              aria-label={`GitHub contributions for ${username}`}
            >
              {weeks.map((week, weekIndex) => (
                <div className="calendar-week" key={weekIndex}>
                  {week.map((day, dayIndex) => (
                    <span
                      key={`${weekIndex}-${dayIndex}`}
                      className="calendar-day"
                      title={day ? `${day.date}: ${day.count}` : ""}
                      style={{
                        background: day ? LEVELS[Math.min(day.level, 4)] : "transparent",
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="calendar-legend" aria-hidden="true">
            Less
            {LEVELS.map((color) => (
              <span key={color} style={{ background: color }} />
            ))}
            More
          </div>
        </>
      ) : null}
    </section>
  );
}
