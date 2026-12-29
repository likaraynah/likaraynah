import { useEffect, useState } from "react";
import { supabase, supabaseConfigured } from "../lib/supabase.js";

function formatWhen(value) {
  if (!value) return "";
  try {
    return new Date(value).toLocaleString("th-TH");
  } catch {
    return "";
  }
}

export default function Guestbook() {
  const [entries, setEntries] = useState([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  async function loadEntries() {
    if (!supabase) {
      setStatus("ยังไม่ได้ตั้งค่า Supabase");
      setLoading(false);
      return;
    }
    const { data, error } = await supabase
      .from("guestbook_entries")
      .select("id, name, message, created_at")
      .order("created_at", { ascending: false })
      .limit(30);
    if (error) throw error;
    setEntries(data || []);
  }

  useEffect(() => {
    loadEntries()
      .catch(() => setStatus("โหลดสมุดเยี่ยมไม่สำเร็จ"))
      .finally(() => setLoading(false));
  }, []);

  async function onSubmit(event) {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedMessage || !supabase) return;

    setSending(true);
    setStatus("กำลังส่ง…");
    const { error } = await supabase.from("guestbook_entries").insert({
      name: trimmedName,
      message: trimmedMessage,
    });
    setSending(false);

    if (error) {
      setStatus("ส่งไม่สำเร็จ ลองใหม่อีกครั้ง");
      return;
    }

    setName("");
    setMessage("");
    setStatus("ส่งแล้ว ขอบคุณครับ");
    try {
      await loadEntries();
    } catch {
      setStatus("ส่งแล้ว แต่โหลดรายการใหม่ไม่สำเร็จ");
    }
  }

  return (
    <div className="stack-page guestbook-page">
      <div className="section-heading">
        <p className="eyebrow">Guestbook · สมุดเยี่ยม</p>
        <h1>
          Leave a <span>note</span>
        </h1>
        <p>ฝากข้อความสั้น ๆ ไว้ได้ ข้อความจะถูกเก็บใน Supabase</p>
      </div>

      {!supabaseConfigured ? (
        <p className="muted">ตั้งค่า VITE_SUPABASE_URL และ VITE_SUPABASE_PUBLISHABLE_KEY เพื่อเปิดสมุดเยี่ยม</p>
      ) : (
        <form className="guestbook-form" onSubmit={onSubmit}>
          <label>
            ชื่อ
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={80}
              required
              autoComplete="name"
            />
          </label>
          <label>
            ข้อความ
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              maxLength={500}
              required
            />
          </label>
          <button className="btn primary" type="submit" disabled={sending}>
            {sending ? "กำลังส่ง…" : "ส่งข้อความ"}
          </button>
          <p className="form-status" role="status">
            {status}
          </p>
        </form>
      )}

      <section className="guestbook-list" aria-live="polite">
        {loading ? <p className="muted">กำลังโหลดข้อความ…</p> : null}
        {!loading && !entries.length ? (
          <p className="muted">ยังไม่มีข้อความ เป็นคนแรกที่ทักทายได้เลย</p>
        ) : null}
        <ul>
          {entries.map((entry) => (
            <li key={entry.id}>
              <div>
                <strong>{entry.name}</strong>
                <time dateTime={entry.created_at}>{formatWhen(entry.created_at)}</time>
              </div>
              <p>{entry.message}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
