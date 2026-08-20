/*
 * Generic tab-swap: works for the 4 page-level tab bars (Tutoring /
 * Careers Fair) and the nested Term 1 / Term 2 toggle inside the
 * Online Courses panel. Each tab bar is linked to its panel group by a
 * matching data-tabs / data-panels value; buttons point at a panel id
 * via data-target.
 */
function initTabs(groupName){
  const bar = document.querySelector(`[data-tabs="${groupName}"]`);
  const panels = document.querySelector(`[data-panels="${groupName}"]`);
  if(!bar || !panels) return;

  bar.addEventListener('click', (e)=>{
    const btn = e.target.closest('.tab-btn');
    if(!btn || !bar.contains(btn)) return;

    bar.querySelectorAll('.tab-btn').forEach(b=>{
      b.classList.remove('active');
      b.setAttribute('aria-selected','false');
    });
    panels.querySelectorAll(':scope > .tab-panel').forEach(p=>p.classList.remove('active'));

    btn.classList.add('active');
    btn.setAttribute('aria-selected','true');
    const target = document.getElementById(btn.dataset.target);
    if(target) target.classList.add('active');
  });
}

/*
 * Builds the Term 1 / Term 2 toggle and schedule tables inside the
 * Online Courses panel from the COURSE_TERMS data block (content.js).
 * Also fills in the price placeholders from the same file, so pricing
 * only ever needs editing in one place.
 */
function renderCourseSchedule(){
  const mount = document.getElementById('term-schedule');
  if(!mount || typeof COURSE_TERMS === 'undefined') return;

  const toggle = document.createElement('div');
  toggle.className = 'term-toggle';
  toggle.setAttribute('data-tabs','term');

  const panels = document.createElement('div');
  panels.setAttribute('data-panels','term');

  COURSE_TERMS.forEach((term, i)=>{
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tab-btn' + (i===0 ? ' active' : '');
    btn.dataset.target = `term-${term.id}`;
    btn.setAttribute('role','tab');
    btn.setAttribute('aria-selected', i===0 ? 'true' : 'false');
    btn.textContent = term.label;
    toggle.appendChild(btn);

    const panel = document.createElement('div');
    panel.className = 'tab-panel' + (i===0 ? ' active' : '');
    panel.id = `term-${term.id}`;

    const heading = document.createElement('p');
    heading.innerHTML = `<strong>${term.heading}</strong>`;
    panel.appendChild(heading);

    const cols = document.createElement('div');
    cols.className = 'tier-cols';
    term.tiers.forEach(tier=>{
      const col = document.createElement('div');
      col.className = 'tier-col';
      const sessions = tier.sessions.map(s=>
        `<li><span class="sess-date">${s.date}</span>${s.topic}</li>`
      ).join('');
      col.innerHTML = `
        <h4>${tier.name} <span style="font-weight:400;">(${tier.note})</span></h4>
        <span class="tier-note">${tier.time}</span>
        <ol>${sessions}</ol>
      `;
      cols.appendChild(col);
    });
    panel.appendChild(cols);
    panels.appendChild(panel);
  });

  mount.appendChild(toggle);
  mount.appendChild(panels);
  initTabs('term');
}

function fillPriceholders(){
  document.querySelectorAll('[data-price="online-course"]').forEach(el=>{
    el.textContent = typeof ONLINE_COURSE_PRICE !== 'undefined' ? ONLINE_COURSE_PRICE : '';
  });
  document.querySelectorAll('[data-price="summer-transition"]').forEach(el=>{
    if(typeof SUMMER_TRANSITION_PRICE !== 'undefined' && SUMMER_TRANSITION_PRICE){
      el.textContent = SUMMER_TRANSITION_PRICE;
      el.hidden = false;
    } else {
      el.hidden = true;
    }
  });
}

document.addEventListener('DOMContentLoaded', ()=>{
  initTabs('main');
  renderCourseSchedule();
  fillPriceholders();
});
