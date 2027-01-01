import React from 'react';

// Flat line drawings of what each project does. Colours are the classes at the end of index.css: p paper, g grey, a accent.
const Draw = ({ children }) => (
  <svg className="draw" viewBox="0 0 480 300" aria-hidden="true" focusable="false">
    {children}
  </svg>
);

const Bar = ({ x, y, w, h = 8, c = 'g' }) => <rect className={c} x={x} y={y} width={w} height={h} rx={h / 2} />;
const Tick = ({ x, y }) => <path className="tick" d={`M${x} ${y}l5 5 9-10`} />;

// JDMatcher: a job post on the left, the verdict on the right.
export const Verdict = () => (
  <Draw>
    <rect className="p" x="48" y="44" width="384" height="280" rx="10" />
    <path className="line" d="M48 76h384M276 76v224" />
    {[64, 78, 92].map((cx) => (
      <circle className="g" cx={cx} cy="60" r="4" key={cx} />
    ))}
    <Bar x={72} y={100} w={120} h={12} c="d" />
    {[[132, 176], [152, 150], [192, 176], [212, 164], [252, 176], [272, 120]].map(([y, w]) => (
      <Bar x={72} y={y} w={w} key={y} />
    ))}
    <rect className="hl" x="66" y="166" width="128" height="20" rx="4" />
    <rect className="hl" x="66" y="226" width="160" height="20" rx="4" />
    <Bar x={72} y={172} w={116} c="a" />
    <Bar x={72} y={232} w={148} c="a" />
    <rect className="a" x="296" y="100" width="116" height="40" rx="20" />
    <text className="w" x="354" y="126" textAnchor="middle">
      Apply
    </text>
    {[176, 208, 240].map((y, i) => (
      <g key={y}>
        <Tick x={298} y={y} />
        <Bar x={324} y={y - 3} w={[84, 64, 76][i]} />
      </g>
    ))}
  </Draw>
);

// Job scraper: four job boards feed one list.
export const Feeds = () => (
  <Draw>
    {['Workday', 'Greenhouse', 'Ashby', 'Lever'].map((board, i) => {
      const y = 66 + i * 56;
      return (
        <g key={board}>
          <path className="wire" d={`M164 ${y}C216 ${y} 210 150 262 150`} />
          <rect className="p" x="40" y={y - 19} width="124" height="38" rx="8" />
          <text className="k" x="102" y={y + 5} textAnchor="middle">
            {board}
          </text>
        </g>
      );
    })}
    <rect className="p" x="262" y="40" width="178" height="220" rx="10" />
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i}>
        {i > 0 && <path className="line" d={`M278 ${40 + i * 44}h146`} />}
        <circle className={i < 2 ? 'a' : 'g'} cx="284" cy={62 + i * 44} r="5" />
        <Bar x={300} y={53 + i * 44} w={[96, 78, 104, 84, 92][i]} c="d" />
        <Bar x={300} y={66 + i * 44} w={[60, 72, 48, 66, 54][i]} h={6} />
      </g>
    ))}
  </Draw>
);

// Kyuniverse Studio: script and voice go in, a finished short comes out.
export const Reel = () => (
  <Draw>
    <rect className="p" x="40" y="52" width="196" height="84" rx="10" />
    {[74, 92, 110].map((y, i) => (
      <Bar x={60} y={y - 3} w={[152, 128, 92][i]} key={y} />
    ))}
    <rect className="p" x="40" y="160" width="196" height="84" rx="10" />
    {[14, 30, 46, 26, 52, 36, 18, 42, 54, 32, 20, 38, 24, 12].map((h, i) => (
      <rect className={i < 8 ? 'a' : 'g'} x={60 + i * 11.2} y={202 - h / 2} width="5" height={h} rx="2.5" key={i} />
    ))}
    <path className="wire" d="M236 94c34 0 24 54 64 54M236 202c34 0 24-54 64-54" />
    <rect className="d" x="300" y="28" width="140" height="244" rx="18" />
    <rect className="p" x="307" y="35" width="126" height="230" rx="12" />
    <circle className="a" cx="370" cy="138" r="26" />
    <path className="white" d="M362 125v26l21-13z" />
    <Bar x={326} y={214} w={88} h={10} c="d" />
    <Bar x={326} y={236} w={88} h={4} />
    <Bar x={326} y={236} w={38} h={4} c="a" />
  </Draw>
);

// SK Art Studio: one selfie picks a guest's photos out of the whole event.
const mine = [1, 6, 8];
export const Faces = () => (
  <Draw>
    <circle className="p" cx="92" cy="150" r="48" />
    <circle className="ring" cx="92" cy="150" r="48" />
    <circle className="a" cx="92" cy="138" r="14" />
    <path className="a" d="M64 180a28 24 0 0 1 56 0z" />
    <path className="wire" d="M148 150h36" />
    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
      const x = 196 + (i % 3) * 84;
      const y = 40 + Math.floor(i / 3) * 76;
      const on = mine.includes(i);
      return (
        <g key={i}>
          <rect className="p" x={x} y={y} width="76" height="68" rx="6" />
          {(on ? [24, 52] : [38]).map((dx, n) => (
            <g className={on && n === 0 ? 'a' : 'g'} key={dx}>
              <circle cx={x + dx} cy={y + 28} r="9" />
              <path d={`M${x + dx - 16} ${y + 58}a16 16 0 0 1 32 0z`} />
            </g>
          ))}
          {on && <rect className="ring" x={x} y={y} width="76" height="68" rx="6" />}
        </g>
      );
    })}
  </Draw>
);

// TexPort: attendance on one phone, salaries on the other.
export const Phones = () => (
  <Draw>
    {[92, 252].map((x) => (
      <g key={x}>
        <rect className="d" x={x} y="36" width="136" height="290" rx="20" />
        <rect className="p" x={x + 7} y="43" width="122" height="290" rx="14" />
      </g>
    ))}
    <text className="k" x="160" y="76" textAnchor="middle">
      Attendance
    </text>
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i}>
        <circle className="g" cx="120" cy={106 + i * 38} r="9" />
        <Bar x={136} y={102 + i * 38} w={[40, 32, 44, 36, 40][i]} />
        {i === 2 ? <Bar x={196} y={103 + i * 38} w={12} h={4} /> : <Tick x={195} y={106 + i * 38} />}
      </g>
    ))}
    <text className="k" x="320" y="76" textAnchor="middle">
      Salary
    </text>
    {[58, 84, 70, 104].map((h, i) => (
      <rect className={i === 3 ? 'a' : 'g'} x={276 + i * 24} y={208 - h} width="16" height={h} rx="3" key={h} />
    ))}
    <path className="line" d="M272 216h96" />
    <Bar x={272} y={236} w={60} c="d" />
    <Bar x={272} y={254} w={96} />
  </Draw>
);

// Inventory: shelves of stock, with the one that is running low marked.
export const Boxes = () => (
  <Draw>
    {[
      [56, 56, 40, 56],
      [40, 40],
      [56, 40, 56, 40, 40],
    ].map((row, r) => {
      const base = 104 + r * 80;
      let x = 64;
      return (
        <g key={base}>
          {row.map((w, i) => {
            const left = x;
            x += w + 8;
            return (
              <g key={i}>
                <rect className={r === 1 ? 'a' : 'p'} x={left} y={base - 48} width={w} height="48" rx="3" />
                <rect className={r === 1 ? 'tape-a' : 'g'} x={left + w / 2 - 4} y={base - 48} width="8" height="16" />
              </g>
            );
          })}
          <rect className="d" x="48" y={base} width="384" height="5" rx="2.5" />
        </g>
      );
    })}
    <text className="k" x="180" y="166">
      Running low
    </text>
    <path className="post" d="M50 40v246M430 40v246" />
  </Draw>
);

// The hero: a lead moving through the CRM's four stages.
export const LeadBoard = () => (
  <div className="board" role="img" aria-label="A lead moving from created to assigned, in progress and converted">
    {[
      ['Created', 3],
      ['Assigned', 2],
      ['In progress', 2],
      ['Converted', 1],
    ].map(([stage, rest], i) => (
      <div className="board__col" key={stage}>
        <p>{stage}</p>
        {Array.from({ length: rest }, (_, n) => (
          <i className="lead-card" key={n} />
        ))}
        <i className={`lead-card lead-card--live s${i}`} />
      </div>
    ))}
  </div>
);
