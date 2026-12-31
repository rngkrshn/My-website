/** Plan view. The dashed path is a question, not a recorded trajectory. */
export default function Mako() {
  return (
    <svg viewBox="0 0 312 240" role="img" aria-labelledby="rover-title rover-desc" fill="none">
      <title id="rover-title">Mako Rover entering a left turn</title>
      <desc id="rover-desc">The two front wheels turn left. The rear wheels stay straight. A dashed arc marks the path whose length I want to measure after revocation.</desc>
      <defs>
        <pattern id="grid" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M16 0H0V16" stroke="#dce5eb" strokeWidth=".8" />
        </pattern>
      </defs>
      <rect width="312" height="240" rx="5" fill="#f6f9fb"/>
      <rect width="312" height="240" rx="5" fill="url(#grid)"/>
      <g stroke="#204f81" strokeWidth="2" strokeLinejoin="round">
        <path d="M120 116H220M120 197H220"/>
        <path d="M145 91H195L203 109V201L190 219H150L137 201V109Z" fill="#dae8f0"/>
        <path d="M145 155H195M152 102H188M152 108H188M152 114H188M152 196H188M152 202H188" opacity=".55"/>
        {[[120,116,-32],[220,116,-22],[120,197,0],[220,197,0]].map(([x,y,angle])=>(
          <g key={x+'-'+y} transform={'translate('+x+' '+y+') rotate('+angle+')'}>
            <rect x="-9" y="-19" width="18" height="38" rx="4" fill="#20384b" stroke="#20384b"/>
            {[-12,-6,0,6,12].map(d=><path key={d} d={'M-7 '+d+'h14'} stroke="#6991a8" strokeWidth="1.4"/>)}
          </g>
        ))}
      </g>
      <path d="M170 155C170 77 126 33 51 33" stroke="#a74321" strokeWidth="2.6" strokeDasharray="5 5"/>
      <circle cx="170" cy="155" r="5.5" fill="#a74321" stroke="white" strokeWidth="2"/>
      <path d="M47 27l12 12m0-12L47 39M178 155h77" stroke="#a74321" strokeWidth="1.5"/>
      <g fontFamily="system-ui, sans-serif" fontSize="13" fontWeight="600" fill="#903817">
        <text x="17" y="58">Rest?</text><text x="245" y="148">Revoke</text>
      </g>
      <path d="M266 95V54m-6 7 6-7 6 7" stroke="#204f81" strokeWidth="1.8"/>
      <text x="266" y="44" textAnchor="middle" fontFamily="system-ui, sans-serif" fontSize="13" fill="#204f81">Front</text>
    </svg>
  );
}
