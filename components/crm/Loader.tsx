// Wskaźnik ładowania CRM: złota kropka objeżdża kwadrat i ciągnie za sobą krótki ślad,
// jak w czołówce z logo. Kontur i ślad biorą kolor tekstu (currentColor), więc pasują
// i do fioletowych, i do białych przycisków. Czyste SVG (SMIL), działa też w komponentach serwera.

const PATH = "M4 4H20V20H4Z"; // obwód = 64
const DUR = "1.4s";

export default function Loader({ className = "size-4", label = "Ładowanie" }: { className?: string; label?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" role="status" aria-label={label} className={`shrink-0 ${className}`}>
      <path d={PATH} stroke="currentColor" strokeOpacity={0.22} strokeWidth={1.5} strokeLinejoin="round" />
      <path d={PATH} stroke="currentColor" strokeOpacity={0.75} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="12 52">
        <animate attributeName="stroke-dashoffset" values="12;-52" dur={DUR} repeatCount="indefinite" />
      </path>
      <circle r={2.6} fill="var(--color-gold-500)">
        <animateMotion path={PATH} dur={DUR} repeatCount="indefinite" />
      </circle>
    </svg>
  );
}
