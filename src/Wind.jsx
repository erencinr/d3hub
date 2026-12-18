// Anchor both moving parts in the island illustration's original pixel grid.
export function Wind() {
  return (
    <svg className="wind" viewBox="0 0 1774 887" aria-hidden="true">
      <defs>
        <linearGradient id="mast">
          <stop stopColor="#fff9e6"/><stop offset="1" stopColor="#bd9e8b"/>
        </linearGradient>
        <linearGradient id="blade">
          <stop stopColor="#fff8df"/><stop offset=".6" stopColor="#e5ceba"/><stop offset="1" stopColor="#aa8e80"/>
        </linearGradient>
        <radialGradient id="hub" cx=".32" cy=".25" r=".72">
          <stop stopColor="#fff79a"/><stop offset=".5" stopColor="#ffbd0b"/><stop offset="1" stopColor="#c97b04"/>
        </radialGradient>
        <linearGradient id="cloth">
          <stop stopColor="#ab130b"/><stop offset=".22" stopColor="#fa3620"/>
          <stop offset=".62" stopColor="#be100c"/><stop offset="1" stopColor="#f8331c"/>
        </linearGradient>
      </defs>
      <path fill="url(#mast)" d="M131 146H143L144 218H130Z"/>
      <rect x="116" y="138" width="24" height="16" rx="8" fill="url(#mast)"/>
      <g transform="translate(139 147) rotate(-15)">
        <g className="rotor">
          {[0,120,240].map(angle => (
            <path key={angle} transform={`rotate(${angle})`} fill="url(#blade)" stroke="#af926d" strokeWidth=".7"
              d="M-4 0Q-12 -20 -7 -45L-2 -73Q0 -79 2 -73L9 -32Q11 -17 4 0Z"/>
          ))}
        </g>
        <circle r="10" fill="url(#hub)"/>
      </g>
      <g transform="translate(1075 19)">
        <path className="flag" fill="url(#cloth)" d="M0 0 C22 -7 39 15 57 6 L57 37 C39 46 22 24 0 31Z"/>
      </g>
    </svg>
  );
}
