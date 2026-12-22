// The same little Guardian Cat appears in different scenes. Decorative, rendered on the server.
export type SceneName = 'trip' | 'story' | 'mail' | 'book' | 'coffee' | 'dinner' | 'dates';

function Cat({ pose }: { pose: 'smile' | 'read' | 'wink' }) {
  return <g>
    <path d="M-98 45Q-133-8-98-116L-46-76Q-2-88 42-76L96-121Q116-71 104-17C139 110-71 122-98 45Z" fill="#222f40" strokeWidth="7"/>
    <path d="M-92-64L-87-94-62-74M58-72L86-97 91-61" fill="#ff9a83" stroke="none"/>
    <g fill="#fff9e6" stroke="#fff9e6" strokeWidth="7">
      {pose === 'smile' ? <path d="M-70-12q18-25 37 0" fill="none"/> : <ellipse cx="-50" cy="-19" rx="6" ry="12"/>}
      {pose === 'read' ? <ellipse cx="46" cy="-19" rx="6" ry="12"/> : <path d="M27-12q18-25 37 0" fill="none"/>}
      <path d="M-15 5q12-6 24 0Q-2 30-15 5" stroke="none"/>
      <path d="M-3 15v9q-13 14-26 1m26-1q12 14 24 1" fill="none" strokeWidth="6"/>
    </g>
    <path stroke="#198369" strokeWidth="5" d="M-77 9l-57-11m55 27-66 3m71 11-50 17M73 9l56-10M77 26l64 4M72 40l48 16"/>
    <path stroke="#ff988b" strokeWidth="9" d="M-67 3h7M55 3h7"/>
    {pose === 'read' && <g stroke="#ffc954" strokeWidth="5">
      <circle cx="-50" cy="-18" r="32"/><circle cx="46" cy="-18" r="32"/>
      <path d="M-18-20q14-10 32 0m-96-1-24-9m184 9 23-10"/>
    </g>}
  </g>;
}

function Paws({ y, x = 70 }: { y: number; x?: number }) {
  return <>{[-1, 1].map(side => <g key={side} transform={`translate(${x * side} ${y}) rotate(${side * 8})`}>
    <rect x="-21" y="-19" width="42" height="51" rx="21" fill="#314157"/>
    <path d="M-7 29v-9m13 9v-9" strokeWidth="3"/>
  </g>)}</>;
}

function Coin({ at }: { at: string }) {
  return <g transform={at}>
    <circle cx="5" cy="3" r="28" fill="#df873a"/><circle r="28" fill="#ffcb48"/>
    <path d="M11-12Q-10-25-10 0T11 12M-15-3H4m-19 7H3" strokeWidth="4"/>
    <path d="M-21-9q3-8 12-12" stroke="#fff6b8" strokeWidth="4"/>
  </g>;
}

function Travel() {
  return <>
    <path d="M304 35C232 11 67 95 93 136c17 23 54-45-29-33" stroke="#17785c" strokeWidth="3.5" strokeDasharray="7 12"/>
    <g transform="translate(394 49) rotate(17) scale(.86)" className="yc-plane">
      <path d="M-74-22l13 36L69-18Q86-28 58-33L14-23-44-44-59-40-21-13-49-5-61-25Z" fill="#fffdf3"/>
      <path d="M27-7l-40 56-23 4L-9-3" fill="#ff986f"/><path d="M39-18l10-2m-26 6h1" strokeWidth="5"/>
    </g>
    <g transform="translate(438 181) rotate(8)" strokeWidth="4">
      <path fill="#f3a45e" d="M-31 6H31V145H-31z"/>
      <path fill="#ffdc8c" d="M-40 50h80V0h-80ZM-37 60h74v12h-74Z"/>
      <path d="M-38 0l38-67L38 0Z" fill="#22896d"/><path d="M0-65v-17m-19 170v52M0 88v52m19-52v52"/>
      <circle cy="25" r="19" fill="#fffdf3"/><path d="M0 13v12l10 5"/>
    </g>
    <g transform="translate(237 165) rotate(-5) scale(.93)">
      <Cat pose="smile"/>
      <rect x="-132" y="168" width="28" height="37" rx="12" fill="#536176"/>
      <rect x="104" y="168" width="28" height="37" rx="12" fill="#536176"/>
      <rect x="-178" y="48" width="348" height="135" rx="23" fill="#ed6f39"/>
      <rect x="-178" y="41" width="333" height="139" rx="23" fill="#ff9654"/>
      <path d="M-175 78h325m-314 87H132" stroke="#df6635" strokeWidth="6"/>
      {[-115, 96].map(x => <rect key={x} x={x} y="42" width="20" height="137" rx="4" fill="#ffda75" strokeWidth="4"/>)}
      <g transform="translate(-10 116) rotate(-8)">
        <rect x="-65" y="-31" width="130" height="62" rx="9" fill="#fff9ec"/>
        <text fill="#17212b" stroke="none" textAnchor="middle" y="16" fontWeight="900" fontSize="46" letterSpacing="2">LON</text>
      </g>
      <path d="M110 101l37 12-12 42-38-11z" fill="#b9a2ff" strokeWidth="4"/>
      <path d="m111 130 6 8 15-12" strokeWidth="4"/>
      <Paws y={46} x={73}/>
    </g>
    <Coin at="translate(415 315) rotate(26) scale(1.15)"/>
  </>;
}

function Envelope() {
  return <>
    <g transform="translate(270 160) rotate(-6)">
      <path d="M-174 8-18-110q17-13 36 0L175 8v154H-174Z" fill="#f9aa3d"/>
      <g transform="translate(0 -10) scale(.93)"><Cat pose="wink"/></g>
      <path d="M-174 8 0 98 175 8v150q0 17-17 17H-157q-17 0-17-17Z" fill="#ffdb75"/>
      <path d="M-165 171-12 69q11-8 24 0l154 102" fill="#ffc14a"/>
      <Paws y={45} x={98}/>
    </g>
    <g transform="translate(443 69) rotate(10)">
      <path d="M-50 30h-9q-16 0-16-18v-42q0-18 17-18H52q18 0 18 18v41q0 19-17 19H-7l-34 25Z" fill="#fffcf2"/>
      {[-30,0,30].map(x => <circle key={x} cx={x} cy="-8" r="6" fill="#17212b"/>)}
    </g>
  </>;
}

function Notebook() {
  return <g transform="translate(275 155) rotate(4)">
    <Cat pose="read"/>
    <path d="M0 67q-100-55-206-32l11 155q98-19 195 7 95-28 195-7l12-155Q98 13 0 67Z" fill="#a88af4"/>
    {[-1, 1].map(side => <g key={side} transform={`scale(${side} 1)`}>
      <path d="M0 67Q64 9 183 15l-9 152Q56 150 0 195Z" fill="#fffaf0"/>
      <path d="M32 79q65-32 119-30M32 111q45-25 115-27M32 143q43-25 101-26" stroke="#57716d" strokeWidth="6"/>
    </g>)}
    <path d="M88 26l-6 71 20-12 17 9 5-74Z" fill="#ff8869"/>
    <Paws y={68} x={187}/>
  </g>;
}

function Mascot() {
  return <g transform="translate(271 162) rotate(-6)">
    <path d="M55 150C211 190 139 60 193 74" stroke="#1b2635" strokeWidth="31"/>
    <path d="M-84 169q-42-163 78-152 132-9 102 152Z" fill="#293a51"/>
    <g transform="scale(1.2)"><Cat pose="smile"/></g>
    <path d="M0 192C-171 102-49 14 0 88 57 21 161 110 0 192Z" fill="#ff856f"/>
    <path d="M-57 105q1-12 13-15" stroke="#ffdfb1" strokeWidth="8"/>
    <Paws y={121} x={82}/>
    <Coin at="translate(-174 67) rotate(-32) scale(1.25)"/>
    <Coin at="translate(175 -61) rotate(19) scale(.88)"/>
  </g>;
}

function Daily({ scene }: { scene: SceneName }) {
  return <g transform="translate(270 154) rotate(-4)">
    <g transform="translate(0 -14)"><Cat pose="smile"/></g>
    {scene === 'coffee' && <>
      <path d="M108 68q115-26 81 53-19 37-99 33" strokeWidth="22"/>
      <path d="M108 68q115-26 81 53-19 37-99 33" strokeWidth="11" stroke="#fffaf2"/>
      <ellipse cy="177" rx="169" ry="22" fill="#ffba52"/>
      <path d="M-137 48q8 144 137 138 126 7 135-138Z" fill="#fffaf2"/>
      <ellipse cy="48" rx="136" ry="23" fill="#a95b37"/>
      <path d="M0 159c-112-72-27-87 0-57 27-30 106-11 0 57Z" fill="#fa947b"/>
      <path d="M-153 17c27-41-36-43-4-90m-34 98c19-32-24-35-5-71" stroke="#227b63" strokeWidth="8"/>
    </>}
    {scene === 'dinner' && <>
      <path d="M-196 62Q-4-2 185 70L1 203Z" fill="#ffda68"/>
      <path d="M-198 66Q0 6 183 77Q218 66 188 42 17-28-201 32q-26 26 3 34Z" fill="#ff9952"/>
      {[[-75,85],[53,90],[-5,141]].map(([x,y])=><circle key={x} cx={x} cy={y} r="22" fill="#ff775e" strokeWidth="4"/>)}
      <path d="M-24 75l4-9M87 71l8 3m-44 56 4-2" strokeWidth="9" stroke="#138367"/>
    </>}
    {scene === 'dates' && <>
      <rect x="-146" y="24" width="292" height="172" rx="18" fill="#fff9eb"/>
      <path d="M-146 85V42q0-18 18-18h256q18 0 18 18v43Z" fill="#fc916a"/>
      {[-100,-50,0,50,100].map(x=><g key={x}>
        <path d={`M${x} 12v28`} strokeWidth="11"/>
        <path d={`M${x-10} 119h20m-20 38h20`} strokeWidth="12" stroke="#59847b"/>
      </g>)}
      <circle cx="93" cy="141" r="47" fill="#ffcb48"/><path d="m70 141 17 15 30-34" strokeWidth="9"/>
    </>}
    <Paws x={scene === 'coffee' ? 100 : 123} y={scene === 'dates' ? 32 : 46}/>
  </g>;
}

export default function Scene({ name }: { name: SceneName }) {
  return <svg viewBox="0 -18 540 403" className="yc-scene-art" fill="none" stroke="#181e2a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M59 248C21 121 150 17 279 39c110 21 234 43 213 193-10 88-132 104-221 114C155 359 81 325 59 248Z" fill="#9de7ca" stroke="none"/>
    <g fill="#55bd9a" stroke="none">{Array.from({ length: 30 }, (_, i) =>
      <circle key={i} cx={80 + (i % 6) * 13} cy={167 + Math.floor(i / 6) * 13} r="3"/>)}</g>
    <path d="M93 340h357M53 340h21m391 0h24" stroke="var(--yc-ink)"/>
    {name === 'trip' ? <Travel/> : name === 'story' ? <Mascot/> : name === 'mail' ? <Envelope/> : name === 'book' ? <Notebook/> : <Daily scene={name}/>}
    <g fill="#ffce48" strokeWidth="4" className="yc-spark">
      <path d="M81 36q1 23 23 26-21 2-23 27-4-24-23-27 21-4 23-26Z"/>
      <path d="M496 217q3 27 27 30-23 3-27 32-3-27-26-32 23-3 26-30Z"/>
      <path d="M39 255q1 16 16 18-15 3-16 18-2-15-15-18 13-2 15-18Z"/>
    </g>
  </svg>;
}
