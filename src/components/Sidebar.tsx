import clsx from "clsx";

type Props = {
  activeIndex: number;
  onJump: (index: number) => void;
  items?: string[];
};

const defaultItems = [
  "DATA CAPTURE",
  "DATA PROCESSING",
  "3DTISE DATA",
];

export default function Sidebar({ activeIndex, onJump, items = defaultItems }: Props) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <img src="/resources/brand/gp_logo.jpg" alt="GP" />
        <div className="brandText">
          <div className="brandTop">R&amp;D SHOWCASE</div>
          <div className="brandBottom">DIGITAL TWIN</div>
        </div>
      </div>

      <div className="navGroup">
        {items.map((t, i) => (
          <button
            key={t}
            className={clsx("navBtn", i === activeIndex && "active")}
            onClick={() => onJump(i)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="sidebarHint">
        Mode: <b>SCROLLYTELLING</b>
        <br />
        Scroll controls videos &amp; UI overlays.
      </div>
    </aside>
  );
}
