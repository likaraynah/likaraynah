import { stack } from "../data/site.js";

export default function TechStack() {
  return (
    <ul className="tech-grid">
      {stack.map((item) => (
        <li key={item.name} className="tech-card">
          <span className="tech-mark" aria-hidden="true">
            {item.mark}
          </span>
          <span>{item.name}</span>
        </li>
      ))}
    </ul>
  );
}
