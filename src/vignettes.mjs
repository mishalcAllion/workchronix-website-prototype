// Animated product screens. All names, numbers and records are made up.
// Timeline attributes, read by assets/site.js:
//   data-seq="n"       gets .is-on at step n (0 = shown at the start of each loop)
//   data-seq-off="n"   loses .is-on at step n
//   data-count-at="n"  counts from data-count-from to data-count-to at step n
//   data-rank-at="n"   sets --i to data-rank at step n (starts at data-start)
// Root: data-tick (ms between steps), data-gaps ("step:ms,..."), data-hold (ms before looping).
import { icon } from './icons.mjs';

const H = {
  timesync: '#5B6FD8', leave: '#12B76A', expenses: '#F59E0B', hr: '#7C93F5',
  projects: '#3B82F6', performance: '#F97316', talent: '#A78BFA', helpdesk: '#94A3B8',
};

const frame = ({ cls, hue, ico, title, sub = '', label, timing = '', body, me = '', extra = '' }) => `
<div class="vg ${cls}" data-vg ${timing} role="img" aria-label="Illustration, made-up data: ${label}">
  <div class="vg__bar">
    <span class="vg__app" style="--hue:${hue}">${icon(ico)}</span>
    <b class="vg__title">${title}</b>${sub ? `<span class="vg__sub">${sub}</span>` : ''}${extra}
    ${me ? `<span class="vg__me">${me}</span>` : ''}
  </div>
  <div class="vg__body">${body}</div>
</div>`;

const chip = (states) =>
  `<span class="chip">${states
    .map(([cls, text, on, off]) => `<span class="chip__s chip--${cls}" data-seq="${on}"${off !== undefined ? ` data-seq-off="${off}"` : ''}>${text}</span>`)
    .join('')}</span>`;

const btn = (text, on, off) =>
  `<span class="vg-btn" data-seq="${on}"${off !== undefined ? ` data-seq-off="${off}"` : ''}>${text}</span>`;

// Renders the final value, so the screen reads correctly without JavaScript; the script resets it to `from`.
const count = (at, to, { from = 0, dec = 0, pre = '', suf = '' } = {}) =>
  `<b class="num" data-count-at="${at}" data-count-from="${from}" data-count-to="${to}" data-count-dec="${dec}" data-pre="${pre}" data-suf="${suf}">${pre}${Number(to).toFixed(dec)}${suf}</b>`;

// ---------------------------------------------------------------- TimeSync
export function timesheet() {
  const cell = (v, n) => `<td><span class="ts__v" data-seq="${n}">${v}</span></td>`;
  return frame({
    cls: 'vg--ts', hue: H.timesync, ico: 'clock', title: 'My timesheet', sub: 'Week 49, 7 to 11 Dec', me: 'NF',
    label: 'a weekly timesheet filling in to 40 hours, submitted and approved',
    timing: 'data-tick="340" data-gaps="11:500,12:600,13:500,14:1300" data-hold="3200"',
    body: `
    <table class="ts">
      <thead><tr><th>Project</th><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th><th>Total</th></tr></thead>
      <tbody>
        <tr><th><span class="dot" style="--hue:${H.projects}"></span>Apollo redesign<small>Design, billable</small></th>
          ${cell('6.0', 1)}${cell('7.0', 3)}${cell('5.0', 5)}${cell('8.0', 7)}${cell('6.0', 9)}<td><b class="ts__v" data-seq="11">32.0</b></td></tr>
        <tr><th><span class="dot" style="--hue:${H.expenses}"></span>Northwind portal<small>Build, billable</small></th>
          ${cell('2.0', 2)}${cell('1.0', 4)}${cell('3.0', 6)}${cell('&ndash;', 8)}${cell('2.0', 10)}<td><b class="ts__v" data-seq="11">8.0</b></td></tr>
      </tbody>
      <tfoot><tr><th>Day total</th>${[2, 4, 6, 8, 10].map((n) => `<td><span class="ts__v" data-seq="${n}">8.0</span></td>`).join('')}<td></td></tr></tfoot>
    </table>
    <div class="vg__foot">
      <span class="ts__total">Week total ${count(11, 40, { dec: 1 })}<span> of 40.0 h</span></span>
      ${chip([['draft', 'Draft', 0, 13], ['info', 'Submitted', 13, 14], ['ok', 'Approved by Priya Nair', 14]])}
      ${btn('Submit week', 12, 13)}
    </div>`,
  });
}

// ---------------------------------------------------------------- Leave
export function leave() {
  // December 2026 starts on a Tuesday. Range: Thu 17 to Mon 21 (Sat, Sun skipped). Fri 25 is a public holiday.
  const steps = { 17: ['sel', 1], 18: ['sel', 2], 19: ['skip', 3], 20: ['skip', 4], 21: ['sel', 5] };
  const days = ['<span class="cal__d is-blank"></span>'];
  for (let d = 1; d <= 31; d++) {
    const dow = (d + 1) % 7; // Mon=0 ... Sun=6, given the 1st is a Tuesday
    const wk = dow >= 5 ? ' is-wkend' : '';
    const hol = d === 25 ? ' is-hol' : '';
    const s = steps[d];
    days.push(`<span class="cal__d${wk}${hol}">${s ? `<i class="cal__${s[0]}" data-seq="${s[1]}"></i>` : ''}<span>${d}</span></span>`);
  }
  return frame({
    cls: 'vg--lv', hue: H.leave, ico: 'calendar', title: 'Request leave', sub: 'Annual leave', me: 'KP',
    label: 'a leave request for 17 to 21 December counting 3 working days, approved, with the balance going from 14 to 11 days',
    timing: 'data-tick="420" data-gaps="6:500,8:600,9:500,10:900,11:900" data-hold="3200"',
    body: `
    <div class="lv">
      <div class="cal">
        <div class="cal__head">December 2026</div>
        <div class="cal__grid">
          ${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((w) => `<span class="cal__w">${w}</span>`).join('')}
          ${days.join('')}
        </div>
        <div class="cal__legend"><span><i class="lg lg--sel"></i>Leave</span><span><i class="lg lg--skip"></i>Not counted</span><span><i class="lg lg--hol"></i>Public holiday</span></div>
      </div>
      <div class="lv__side">
        <dl class="kv">
          <div><dt>Dates</dt><dd>17 to 21 Dec</dd></div>
          <div><dt>Working days</dt><dd><b class="ts__v" data-seq="6">3 days</b><small class="ts__v" data-seq="6">Sat and Sun skipped</small></dd></div>
          <div><dt>Annual balance</dt><dd>${count(10, 11, { from: 14, dec: 1, suf: ' days' })}</dd></div>
        </dl>
        <ol class="chain">
          <li class="ts__v" data-seq="7"><span class="av">PN</span><span>Priya Nair<small>Team lead</small></span><span class="chain__ok" data-seq="10">${icon('check')}</span></li>
          <li class="ts__v" data-seq="7"><span class="av av--hr">HR</span><span>HR team<small>Final approval</small></span><span class="chain__ok" data-seq="11">${icon('check')}</span></li>
        </ol>
        <div class="vg__foot vg__foot--tight">
          ${chip([['draft', 'Draft', 0, 9], ['warn', 'Waiting for approval', 9, 11], ['ok', 'Approved', 11]])}
          ${btn('Send request', 8, 9)}
        </div>
      </div>
    </div>`,
  });
}

// ---------------------------------------------------------------- Expenses
export function expense() {
  const step = (label, n) => `<li class="track__s" data-seq="${n}"><i></i><span>${label}</span></li>`;
  return frame({
    cls: 'vg--ex', hue: H.expenses, ico: 'receipt', title: 'New claim', sub: 'EXP-2026-0142', me: 'NF',
    label: 'an expense claim for LKR 18,500 with its receipt, checked against the category budget, approved and paid',
    timing: 'data-tick="480" data-gaps="7:700,8:900,9:900,10:900" data-hold="3200"',
    body: `
    <div class="ex">
      <div class="rcpt ts__v" data-seq="1">
        <b>HARBOUR ROOM</b><small>Colombo 03 &middot; 09 Dec 2026</small>
        <span><em>Food and drinks</em><em>16,400.00</em></span>
        <span><em>Service 10%</em><em>1,640.00</em></span>
        <span><em>Tip</em><em>460.00</em></span>
        <span class="rcpt__tot"><em>Total LKR</em><em>18,500.00</em></span>
      </div>
      <div class="ex__form">
        <dl class="kv kv--form">
          <div class="ts__v" data-seq="2"><dt>Category</dt><dd>Client entertainment</dd></div>
          <div class="ts__v" data-seq="3"><dt>Project</dt><dd>Northwind portal</dd></div>
          <div class="ts__v" data-seq="4"><dt>Amount</dt><dd>LKR 18,500.00</dd></div>
          <div class="ts__v" data-seq="5"><dt>Receipt</dt><dd>${icon('check')} harbour-room.jpg</dd></div>
        </dl>
        <div class="budget ts__v" data-seq="6">
          <div class="budget__row"><span>Client entertainment, December</span><span>LKR 41,500 of 60,000</span></div>
          <div class="bar"><span class="bar__fill" data-seq="6" style="--v:.69"></span></div>
          <small>Within the monthly limit</small>
        </div>
      </div>
    </div>
    <ol class="track">${step('Submitted', 7)}${step('Manager approved', 8)}${step('Finance checked', 9)}${step('Paid', 10)}</ol>
    <p class="ex__paid ts__v" data-seq="10">${icon('file')} PAY-2041, proof of payment attached</p>`,
  });
}

// ---------------------------------------------------------------- Approvals (story)
export function approvals() {
  const row = (hue, title, who, meta, n) => `
    <div class="ap" data-seq="${n}">
      <span class="dot" style="--hue:${hue}"></span>
      <span class="ap__t"><b>${title}</b><small>${who} &middot; ${meta}</small></span>
      <span class="vg-btn vg-btn--line"><span class="b-a">Approve</span><span class="b-d">${icon('check')} Done</span></span>
    </div>`;
  return frame({
    cls: 'vg--ap', hue: H.timesync, ico: 'check', title: 'Waiting on you', sub: 'Priya Nair', me: 'PN',
    label: 'an approvals list where a timesheet, a leave request and an expense claim are approved one after another',
    timing: 'data-tick="900" data-gaps="1:600" data-hold="2600"',
    body: `
    ${row(H.timesync, 'Week 49 timesheet', 'Nadia Fernando', '40.0 h', 1)}
    ${row(H.leave, 'Annual leave, 17 to 21 Dec', 'Kasun Perera', '3 days', 2)}
    ${row(H.expenses, 'Client dinner, Northwind', 'Nadia Fernando', 'LKR 18,500', 3)}
    <div class="vg__foot">${chip([['warn', '3 waiting', 0, 1], ['warn', '2 waiting', 1, 2], ['warn', '1 waiting', 2, 3], ['ok', 'All clear', 3]])}<span class="vg__note">Finance is told the claim is ready to pay</span></div>`,
  });
}

// ---------------------------------------------------------------- Month close (story)
export function close() {
  return frame({
    cls: 'vg--cl', hue: H.projects, ico: 'lock', title: 'Apollo redesign', sub: 'November 2026', me: 'RM',
    label: 'a project month being closed once 1,284 approved hours are signed off, with a 31 percent margin',
    timing: 'data-tick="700" data-gaps="3:900" data-hold="3400"',
    body: `
    <div class="cl">
      <dl class="kv kv--big">
        <div class="ts__v" data-seq="1"><dt>Approved hours</dt><dd>1,284.0 h</dd></div>
        <div class="ts__v" data-seq="1"><dt>Open edit requests</dt><dd>0</dd></div>
        <div class="ts__v" data-seq="2"><dt>Margin this month</dt><dd>${count(2, 31, { suf: '%' })}</dd></div>
      </dl>
      <div class="cl__lock">
        <span class="cl__ic cl__ic--open" data-seq="0" data-seq-off="3">${icon('unlock')}</span>
        <span class="cl__ic cl__ic--shut" data-seq="3">${icon('lock')}</span>
        ${chip([['info', 'Month open', 0, 3], ['ok', 'Month closed', 3]])}
      </div>
    </div>
    <p class="vg__note ts__v" data-seq="4">Changes now need an edit request with a reason.</p>`,
  });
}

// ---------------------------------------------------------------- Mini HR
export function profile() {
  return frame({
    cls: 'vg--hr', hue: H.hr, ico: 'id', title: 'Amara Jayasinghe', sub: 'Senior Engineer, Platform team', me: 'HR',
    label: 'an employee profile showing private details masked, an employment history and a promotion letter being signed',
    timing: 'data-tick="900" data-gaps="3:400,6:400,8:1100" data-hold="2600"',
    body: `
    <div class="tabs-mini">
      <span class="tm">Profile<i class="tm__u" data-seq="0" data-seq-off="3"></i></span>
      <span class="tm">Employment<i class="tm__u" data-seq="3" data-seq-off="6"></i></span>
      <span class="tm">Documents<i class="tm__u" data-seq="6"></i></span>
    </div>
    <div class="panes">
      <div class="pane" data-seq="0" data-seq-off="3">
        <dl class="kv">
          <div><dt>Work email</dt><dd>amara.j@example.com</dd></div>
          <div><dt>Team</dt><dd>Platform, reports to Priya Nair</dd></div>
          <div><dt>Contract</dt><dd>Permanent</dd></div>
          <div><dt>National ID</dt><dd class="masked">${icon('lock')} &bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;4521 <small>HR only</small></dd></div>
        </dl>
      </div>
      <div class="pane" data-seq="3" data-seq-off="6">
        <ol class="hist">
          <li><b>Jan 2022</b><span>Associate Engineer, Platform</span></li>
          <li><b>Apr 2024</b><span>Engineer, Platform</span></li>
          <li class="ts__v" data-seq="4"><b>Dec 2026</b><span>Senior Engineer, Platform</span></li>
        </ol>
      </div>
      <div class="pane" data-seq="6">
        <ul class="docs">
          <li>${icon('file')}<span>Employment contract<small>Signed 10 Jan 2022</small></span></li>
          <li>${icon('file')}<span>Promotion letter<small class="ts__v" data-seq="6" data-seq-off="8">Waiting for Amara to sign</small><small class="ts__v" data-seq="8">Signed today</small></span>${chip([['warn', 'To sign', 6, 8], ['ok', 'Signed', 8]])}</li>
        </ul>
      </div>
    </div>`,
  });
}

// ---------------------------------------------------------------- Projects & Profitability
export function project() {
  const cost = (label, v, n) => `<div class="cost"><span>${label}</span><span class="bar"><span class="bar__fill" data-seq="${n}" style="--v:${v}"></span></span></div>`;
  return frame({
    cls: 'vg--pj', hue: H.projects, ico: 'chart', title: 'Northwind portal', sub: 'Fixed price, budget LKR 3.50M', me: 'RM',
    label: 'a project budget at 68 percent with a burndown running ahead of plan, a warning to the project lead and a 31 percent margin',
    timing: 'data-tick="650" data-gaps="4:900" data-hold="3600"',
    body: `
    <div class="pj">
      <dl class="kv kv--big kv--row">
        <div><dt>Budget used</dt><dd>${count(1, 68, { suf: '%' })}</dd></div>
        <div><dt>Margin</dt><dd>${count(3, 31, { suf: '%' })}</dd></div>
      </dl>
      <svg class="burn" viewBox="0 0 300 120" aria-hidden="true">
        <path class="burn__grid" d="M0 30H300M0 60H300M0 90H300"/>
        <path class="burn__plan" d="M4 12L296 112" pathLength="1"/>
        <path class="burn__act" data-seq="2" d="M4 12L60 36L116 60L170 86" pathLength="1"/>
        <circle class="burn__now ts__v" data-seq="2" cx="170" cy="86" r="4"/>
        <text x="296" y="106" text-anchor="end">plan</text>
      </svg>
      <div class="costs">${cost('Design', 0.34, 3)}${cost('Build', 0.55, 3)}${cost('QA', 0.11, 3)}</div>
      <p class="alert ts__v" data-seq="4">${icon('shield')} Spending faster than plan. Rohan Mehta has been told.</p>
    </div>`,
  });
}

// ---------------------------------------------------------------- Performance
export function review() {
  const person = (av, name, steps) => `
    <div class="rv">
      <span class="av">${av}</span><span class="rv__n">${name}</span>
      <span class="stages">${steps.map((n, i) => `<i class="stage" data-seq="${n}" title="${['Self review', '360 feedback', 'Manager review', 'Done'][i]}"></i>`).join('')}</span>
    </div>`;
  const goal = (text, n) => `<li><span class="goal__box">${n === null ? '' : `<span class="goal__tick" data-seq="${n}">${icon('check')}</span>`}</span>${text}</li>`;
  return frame({
    cls: 'vg--rv', hue: H.performance, ico: 'target', title: 'H2 2026 reviews', sub: 'Platform team', me: 'PN',
    label: 'a review cycle where four people move through self review, feedback and manager review, and goals are ticked off',
    timing: 'data-tick="520" data-hold="3000"',
    body: `
    <div class="rvw">
      <div class="rv__list">
        <div class="rv__head"><span>Person</span><span class="stages stages--head"><i>Self</i><i>360&deg;</i><i>Manager</i><i>Done</i></span></div>
        ${person('AJ', 'Amara Jayasinghe', [0, 1, 4, 8])}
        ${person('KP', 'Kasun Perera', [0, 2, 5, 9])}
        ${person('NF', 'Nadia Fernando', [1, 3, 6, 10])}
        ${person('RK', 'Ravi Kumar', [2, 4, 7, 11])}
      </div>
      <div class="goals">
        <b>Goals, Amara</b>
        <ul>${goal('Lead the access rollout', 5)}${goal('Mentor two associates', 9)}${goal('Release in one day', null)}</ul>
        <p class="vg__note">1:1 on Thursday, 3 actions open</p>
      </div>
    </div>`,
  });
}

// ---------------------------------------------------------------- TalentSync
export function hiring() {
  const people = [
    ['IW', 'Ishara Wijesekara', '8 yrs, test automation', 92, 0, 2],
    ['TB', 'Tom Baker', '6 yrs, API testing', 87, 1, 4],
    ['MS', 'Meera Shah', '5 yrs, mobile QA', 81, 2, 0],
    ['AD', 'Arun Das', '4 yrs, manual QA', 74, 3, 3],
    ['LK', 'Lena Koch', '2 yrs, QA intern', 63, 4, 1],
  ];
  const rows = people.map(([av, name, tag, score, rank, start]) => `
    <div class="cand" data-rank-at="3" data-rank="${rank}" data-start="${start}" style="--i:${start}">
      <span class="av">${av}</span>
      <span class="cand__n"><b>${name}</b><small>${tag}</small></span>
      <span class="bar bar--sm"><span class="bar__fill" data-seq="1" style="--v:${score / 100}"></span></span>
      <b class="cand__s">${score}</b>
      ${rank === 0 ? `<span class="cand__tag">${chip([['info', 'Interview Thu 10:00', 4, 6], ['ok', 'Offer', 6]])}</span>` : ''}
    </div>`).join('');
  return frame({
    cls: 'vg--hi', hue: H.talent, ico: 'search', title: 'Senior QA Engineer', sub: '46 applicants', me: 'HR',
    label: 'five candidates being ranked by match score, the top candidate interviewed and offered the role',
    timing: 'data-tick="800" data-gaps="3:400,6:1200" data-hold="3000"',
    extra: `<span class="vg__pill ts__v" data-seq="2">Ranked by match</span>`,
    body: `<div class="cands" style="--rows:5">${rows}</div>
    <p class="vg__note ts__v" data-seq="5">Panel scores: 3 of 3 in</p>`,
  });
}

// ---------------------------------------------------------------- IT Helpdesk (coming soon)
export function helpdesk() {
  return frame({
    cls: 'vg--hd', hue: H.helpdesk, ico: 'lifebuoy', title: 'IT Helpdesk', sub: 'Coming soon', me: 'IT',
    label: 'a help request moving from new to in progress to resolved',
    timing: 'data-tick="900" data-gaps="3:300,5:300" data-hold="2800"',
    body: `
    <div class="board">
      <div class="board__cols"><span>New</span><span>In progress</span><span>Resolved</span></div>
      <div class="board__lane">
        <div class="hd-step" data-seq="3"><div class="hd-step" data-seq="5">
          <div class="hd-card ts__v" data-seq="1">
            <b>VPN will not connect</b><small>Ravi Kumar &middot; Network</small>
            <span class="hd-card__row">${chip([['draft', 'No priority', 1, 2], ['warn', 'High', 2, 5], ['ok', 'Resolved', 5]])}</span>
          </div>
        </div></div>
      </div>
    </div>
    <p class="vg__note ts__v" data-seq="4">IT: profile reset, please try again.</p>
    <div class="asset ts__v" data-seq="5">${icon('id')} MacBook Pro 14, assigned to Ravi Kumar</div>`,
  });
}

// ---------------------------------------------------------------- Assistant
export function chat() {
  return frame({
    cls: 'vg--ai', hue: H.timesync, ico: 'chat', title: 'WorkChronix Assistant', sub: 'TimeSync', me: 'NF',
    label: 'a chat where the assistant logs 6 hours on a project and says how many hours are left in the week',
    timing: 'data-tick="700" data-gaps="3:1200,4:900,6:1200" data-hold="3600"',
    body: `
    <div class="msgs">
      <p class="msg msg--me" data-seq="1">Log 6 hours on Apollo redesign for today, design work</p>
      <p class="msg msg--typing" data-seq="2" data-seq-off="3"><i></i><i></i><i></i></p>
      <div class="msg msg--bot" data-seq="3">Done. 6.0 h on Apollo redesign, Design, today. Your week is at 30.0 of 40.0 h.
        <span class="msg__card"><span class="dot" style="--hue:${H.projects}"></span>Apollo redesign &middot; Design &middot; 6.0 h<span class="chip"><span class="chip__s chip--draft is-static">Draft</span></span></span></div>
      <p class="msg msg--me" data-seq="4">What's left to fill this week?</p>
      <p class="msg msg--typing" data-seq="5" data-seq-off="6"><i></i><i></i><i></i></p>
      <p class="msg msg--bot" data-seq="6">Thursday and Friday, 10.0 h in total, before you can submit.</p>
    </div>`,
  });
}

// ---------------------------------------------------------------- AI assistant connected over MCP
export function mcp() {
  const tool = (text, n) => `<p class="tool ts__v" data-seq="${n}">${icon('plug')}<span>WorkChronix</span>${text}</p>`;
  return frame({
    cls: 'vg--mcp', hue: '#374EBE', ico: 'chat', title: 'Your AI assistant', sub: 'Connected to WorkChronix as Priya Nair', me: 'PN',
    label: 'an AI assistant connected to WorkChronix as a supervisor: it lists two timesheets waiting for review, approves them, and refuses to approve a timesheet for someone outside her teams',
    timing: 'data-tick="750" data-gaps="3:900,4:1100,6:900,7:1100,9:900,10:1100" data-hold="3800"',
    body: `
    <div class="msgs msgs--tall">
      <p class="msg msg--me" data-seq="1">Which timesheets are waiting for me?</p>
      ${tool('Review queue', 2)}
      <p class="msg msg--bot" data-seq="3">Two for week 49: Nadia Fernando, 40.0 h, and Kasun Perera, 38.5 h.</p>
      <p class="msg msg--me" data-seq="4">Approve both.</p>
      ${tool('Approve timesheets', 5)}
      <p class="msg msg--bot" data-seq="6">Done. Both timesheets are approved.</p>
      <p class="msg msg--me" data-seq="7">And Ravi Kumar's?</p>
      ${tool('Review queue', 8)}
      <p class="msg msg--bot msg--stop" data-seq="9">${icon('lock')}<span>Ravi is not in a team you review, so I can't approve his timesheet.</span></p>
    </div>`,
  });
}

// ---------------------------------------------------------------- Slack (a generic chat app, not Slack's own look)
export function slackChat() {
  return frame({
    cls: 'vg--sl', hue: '#5B6FD8', ico: 'chat', title: 'Direct message', sub: 'WorkChronix bot', me: 'NF',
    label: 'a chat app where the WorkChronix bot reminds Nadia about hours left to log, then answers how many hours she logged on a project this month',
    timing: 'data-tick="800" data-gaps="2:1200,3:900,5:1200" data-hold="3600"',
    body: `
    <div class="msgs">
      <div class="msg msg--bot" data-seq="1"><b class="msg__from">WorkChronix</b>Week 49 is due on Friday. You have 8.0 h left to log.</div>
      <p class="msg msg--me" data-seq="2">How many hours have I logged on Northwind this month?</p>
      <p class="msg msg--typing" data-seq="3" data-seq-off="4"><i></i><i></i><i></i></p>
      <div class="msg msg--bot" data-seq="4"><b class="msg__from">WorkChronix</b>24.0 h on Northwind portal so far in December.</div>
    </div>`,
  });
}

// ---------------------------------------------------------------- Settings > Access
export function access() {
  const perm = (label, scope, on, extra = '') => `
    <div class="perm">
      <span class="perm__l">${label}</span>
      ${on === null ? '<span class="perm__scope perm__scope--off">Off</span>' : `<span class="perm__scope ts__v" data-seq="${on}">${scope}${extra}</span>`}
      <span class="sw${on === null ? ' sw--off' : ''}"${on === null ? '' : ` data-seq="${on}"`}><i></i></span>
    </div>`;
  const role = (name, tag, cls = '', n = null) => `<li class="rl ${cls}${n === null ? '' : ' ts__v'}"${n === null ? '' : ` data-seq="${n}"`}><span>${name}</span><small>${tag}</small></li>`;
  return frame({
    cls: 'vg--acc', hue: '#374EBE', ico: 'shield', title: 'Settings', sub: 'Access', me: 'AD',
    label: 'an access settings screen where a custom Project lead role is created and given permissions, then the effective access view explains why Rohan Mehta can approve expense claims up to LKR 50,000',
    timing: 'data-tick="650" data-gaps="6:900,7:700,8:1200" data-hold="3600"',
    body: `
    <div class="tabs-mini">
      <span class="tm">Roles<i class="tm__u" data-seq="0" data-seq-off="7"></i></span>
      <span class="tm">Groups</span>
      <span class="tm">People</span>
      <span class="tm">Effective access<i class="tm__u" data-seq="7"></i></span>
    </div>
    <div class="panes">
      <div class="pane" data-seq="0" data-seq-off="7">
        <div class="acc">
          <ul class="rls">
            ${role('Employee', 'Built-in')}
            ${role('Supervisor', 'Built-in')}
            ${role('Finance', 'Built-in')}
            ${role('HR', 'Built-in')}
            ${role('Project lead', 'Custom', 'rl--new', 1)}
          </ul>
          <div class="perms">
            <p class="perms__h">Project lead<span class="ts__v" data-seq="6">${chip([['ok', 'Saved', 6]])}</span></p>
            ${perm('Review timesheets', 'Project', 2)}
            ${perm('Approve expense claims', 'Team', 3, '<b> up to LKR 50,000</b>')}
            ${perm('Manage project budgets', 'Project', 4)}
            ${perm('See private HR details', '', null)}
            ${perm('Approve leave', '', null)}
          </div>
        </div>
      </div>
      <div class="pane" data-seq="7">
        <div class="eff">
          <div class="eff__who"><span class="av">RM</span><span><b>Rohan Mehta</b><small>Project lead, Northwind portal</small></span></div>
          <p class="eff__q">Can approve expense claims</p>
          <p class="eff__a ts__v" data-seq="8"><b>Yes, up to LKR 50,000</b>, for the Northwind portal team.</p>
          <ol class="eff__path ts__v" data-seq="8">
            <li>${icon('users')}<span>Group <b>Northwind leads</b></span></li>
            <li>${icon('id')}<span>Role <b>Project lead</b></span></li>
            <li>${icon('check')}<span>Permission <b>Approve expense claims</b>, team reach</span></li>
          </ol>
        </div>
      </div>
    </div>`,
  });
}

// ---------------------------------------------------------------- Home hero: the whole suite at work
export function heroApp(modules) {
  const rail = modules
    .map((m, i) => `<span class="rail__m${m.status === 'soon' ? ' is-soon' : ''}" style="--hue:${m.hue}">${icon(m.icon)}<span>${m.name}</span>${[0, 1, 2, 5, 6].includes(i) ? `<i class="rail__ping" data-seq="${[1, 2, 3, null, null, 4, 5][i]}" data-seq-off="${[1, 2, 3, null, null, 4, 5][i] + 1}"></i>` : ''}</span>`)
    .join('');
  const note = (hue, mod, text, n) => `<li class="note" data-seq="${n}"><span class="dot" style="--hue:${hue}"></span><span><b>${text}</b><small>${mod}</small></span></li>`;
  const ap = (hue, title, meta, n) => `<div class="ap ap--sm" data-seq="${n}"><span class="dot" style="--hue:${hue}"></span><span class="ap__t"><b>${title}</b><small>${meta}</small></span><span class="vg-btn vg-btn--line"><span class="b-a">Approve</span><span class="b-d">${icon('check')} Done</span></span></div>`;
  return `
<div class="vg vg--hero" data-vg data-tick="850" data-gaps="6:700,9:900" data-hold="3200" role="img" aria-label="Illustration, made-up data: the WorkChronix home screen, where updates from timesheets, leave, expenses, reviews and hiring arrive in one feed and approvals are cleared">
  <div class="vg__bar">
    <span class="vg__brand"><svg class="mk" viewBox="7 14 50 36" aria-hidden="true"><g fill="none" stroke-width="8" stroke-linecap="round"><line x1="11" y1="18" x2="25" y2="46" stroke="#17204F"/><line x1="39" y1="46" x2="53" y2="18" stroke="#17204F"/><line x1="25" y1="46" x2="39" y2="18" stroke="#374EBE"/><line x1="25" y1="18" x2="39" y2="46" stroke="#374EBE"/></g></svg>WorkChronix</span>
    <span class="vg__search">Search people, projects, claims</span>
    <span class="vg__me">PN</span>
  </div>
  <div class="hero-app">
    <nav class="rail" aria-hidden="true">${rail}</nav>
    <div class="hero-app__main">
      <p class="greet">Good morning, Priya</p>
      <p class="greet__sub"><span class="ts__v" data-seq="0" data-seq-off="7">3 things are waiting on you</span><span class="ts__v" data-seq="7" data-seq-off="8">2 things are waiting on you</span><span class="ts__v" data-seq="8" data-seq-off="9">1 thing is waiting on you</span><span class="ts__v" data-seq="9">You are all caught up</span></p>
      <div class="hero-app__aps">
        ${ap('#5B6FD8', 'Week 49 timesheet, Nadia Fernando', '40.0 h, TimeSync', 7)}
        ${ap('#12B76A', 'Annual leave, Kasun Perera', '17 to 21 Dec, 3 days', 8)}
        ${ap('#F59E0B', 'Client dinner, Northwind', 'LKR 18,500, Expenses', 9)}
      </div>
      <div class="wk">
        <div class="wk__head"><b>Your week</b><span>32.0 of 40.0 h</span></div>
        <div class="wk__bars">${[8, 8, 8, 8, 0].map((v, i) => `<span><i style="--v:${v / 8}"></i><small>${['Mon', 'Tue', 'Wed', 'Thu', 'Fri'][i]}</small></span>`).join('')}</div>
      </div>
    </div>
    <aside class="feed">
      <b class="feed__h">Notifications</b>
      <ol>
        ${note('#5B6FD8', 'TimeSync', 'Nadia submitted week 49', 1)}
        ${note('#12B76A', 'Leave Management', 'Kasun asked for 17 to 21 Dec', 2)}
        ${note('#F59E0B', 'Expenses &amp; Claims', 'A claim is ready for you', 3)}
        ${note('#F97316', 'Performance', 'H2 reviews open on Monday', 4)}
        ${note('#A78BFA', 'TalentSync', '12 new applicants ranked', 5)}
      </ol>
    </aside>
  </div>
</div>`;
}

// ---------------------------------------------------------------- Sign-in: what is waiting
export function waiting() {
  const it = (hue, text, n) => `<li class="ts__v" data-seq="${n}"><span class="dot" style="--hue:${hue}"></span>${text}</li>`;
  return `<ul class="waiting" data-vg data-tick="700" data-gaps="1:900" data-hold="4000" role="img" aria-label="Illustration, made-up data: three timesheets to review, one leave request and two claims waiting">
    ${it('#5B6FD8', '3 timesheets to review', 1)}
    ${it('#12B76A', '1 leave request', 2)}
    ${it('#F59E0B', '2 claims to approve', 3)}
  </ul>`;
}

export const VIGNETTES = { timesheet, leave, expense, approvals, close, profile, project, review, hiring, helpdesk, chat, mcp, access, slackChat };
