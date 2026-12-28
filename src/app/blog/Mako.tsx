/** Side elevation for the article. A schematic, not a mechanical drawing. */
export default function Mako() {
  return (
    <svg viewBox="0 0 372 244" role="img" aria-label="Side view of Mako with its front foot raised" fill="none">
      <g stroke="currentColor" opacity=".17" strokeWidth=".7">
        {Array.from({length:17},(_,i)=><path key={i} d={'M'+(26+20*i)+' 14v211'} />)}
        {Array.from({length:11},(_,i)=><path key={i} d={'M12 '+(24+20*i)+'h348'} />)}
      </g>
      <path d="M12 224H360" stroke="currentColor" strokeWidth="1.4" />
      <g strokeLinejoin="round" strokeLinecap="round">
        <path d="M98 69L143 143L121 217M261 69L222 148L257 217" stroke="#8499bc" strokeWidth="15"/>
        <path d="M110 219h22m114 0h22" stroke="#576989" strokeWidth="9"/>
        <path d="M61 43L76 30H281L301 47V81L286 89H77L61 77Z" fill="#122954" stroke="#0c1e40" strokeWidth="2"/>
        <path d="M83 34H273M145 79H225" stroke="#87a9de" strokeWidth="2"/>
        <path d="M297 51h12v21h-12" fill="#316de7"/><circle cx="305" cy="62" r="3" fill="#a9edff"/>
        <path d="M89 68L107 145L60 215M270 68L251 148L313 192" stroke="#0f3065" strokeWidth="23"/>
        <path d="M89 68L107 145L60 215M270 68L251 148L313 192" stroke="#376ac1" strokeWidth="16"/>
        <path d="M91 84L102 129M267 84L256 131M98 159L70 201M266 158L301 184" stroke="#b9d9ff" strokeWidth="3"/>
        <path d="M49 218h21M304 190l19 5" stroke="#102951" strokeWidth="11"/>
      </g>
      {[[89,68],[270,68],[107,145],[251,148]].map(([x,y])=>
        <g key={x} transform={'translate('+x+' '+y+')'}>
          <circle r="16" fill="#f8fbff" stroke="#173b73" strokeWidth="3"/>
          <circle r="9" fill="#1f4d9b"/><circle r="3" fill="white"/>
        </g>)}
      <text x="180" y="63" fontFamily="monospace" fontSize="15" fill="#fff" textAnchor="middle" letterSpacing="4">MAKO</text>
      <path d="M314 204V223" stroke="#ba5117" strokeDasharray="3 3" strokeWidth="2"/>
      <circle cx="314" cy="224" r="3" fill="#ba5117"/>
    </svg>
  );
}
