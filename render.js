const icons = [
  "<svg aria-hidden=\"true\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 9l10-5 10 5-10 5z M5 11v6q7 5 14 0v-6 M22 9v7\"/></svg>",
  "<svg aria-hidden=\"true\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 6l-6 6 6 6 M17 6l6 6-6 6 M14 3l-4 18\"/></svg>",
  "<svg aria-hidden=\"true\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 3h8v6H8z M2 16h8v5H2z M14 16h8v5h-8z M12 9v4 M6 16v-3h12v3\"/></svg>"
];
const key = document.body.dataset.page;
const profile = profiles[key];
document.querySelector('#brand').textContent=person.name;
document.querySelector('#credit').textContent='© '+new Date().getFullYear()+' '+person.name+' · '+person.location;
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function item(id) {
  if (id==='question') return `<p class="question">${esc(person.question)}</p>`;
  const entry = jobs[id] || items[id];
  if (!entry) throw Error('Unknown CV entry: '+id);
  const label = entry.title + (entry.organisation ? ', ' + entry.organisation : '');
  const url = entry.link?.startsWith('https://') ? entry.link : null;
  return `<article>${entry.dates?`<small>${esc(entry.dates)}</small>`:''}
    <h3>${esc(label)}</h3><p>${esc(entry.text)}</p>
    ${url?`<a class="textlink" href="${esc(url)}">${esc(entry.label)} ↗</a>`:''}</article>`;
}
function headingBlock(tag, heading, text, actions='') {
  document.title=heading+' | '+person.name;
  return `<div class="top"><div class="kicker">${esc(tag)}</div>
  <h1>${esc(heading)}</h1><p class="intro">${esc(text)}</p>${actions}</div>`;
}
function cv() {
  const buttons = `<div class="row"><button id="download" class="cta">Download PDF ↓</button>
  <a class="textlink" href="../index.html#cvs">All CVs</a></div>`;
  return headingBlock(person.name+' / '+person.location,profile.title+' CV',profile.summary,buttons) +
    Object.entries(profile.sections).map(([heading,ids]) =>
      `<section><h2>${esc(heading)}</h2>${ids.map(item).join('')}</section>`).join('');
}
function landing() {
  document.title='Home | '+person.name;
  const cards = Object.entries(profiles).map(([id,view],i) =>
    `<a class="card" href="${id}/index.html"><span class="icon">${icons[i]}</span>
    <h3>${esc(view.title)}</h3><p>${esc(view.card)}</p><span class="textlink">View CV →</span></a>`).join('');
  const timeline = Object.values(jobs).map(job =>
    `<details><summary>${esc(job.title)} <span> · ${esc(job.dates)}</span></summary>
    <p><b>${esc(job.organisation)}</b><br>${esc(job.text)}</p></details>`).join('');
  return `<div class="hero"><div><div class="kicker">${esc(person.headline)}</div>
    <h1>Hello, I’m <em>${esc(person.name)}.</em></h1><p>${esc(person.intro)}</p>
    <div class="row"><a class="cta" href="#cvs">Explore my CVs ↓</a>
    <a class="textlink" href="research/index.html">My research ↗</a></div></div>
    <img class="art" src="art.svg" alt=""></div>
    <section id="cvs"><h2>Three ways to explore my work</h2><div class="grid">${cards}</div></section>
    <section><h2>Career timeline</h2><p>Select a role to see what I worked on.</p>${timeline}</section>`;
}
function collection() {
  const headings = {
    research:['Proposed PhD research','Digital healthcare',person.question],
    projects:['Selected projects','Software in practice','These are projects I worked on at '+jobs.edt.organisation+'.'],
    publications:['Writing and academic service','Publications','My technical writing draws on my experience teaching programming and building applications.'],
    certifications:['Education and training','Credentials','Degrees, professional certification and short courses.']
  };
  return headingBlock(...headings[key]) + collections[key].map(item).join('') +
    (key==='research' ? '<div class="row"><a class="textlink" href="../academic/index.html">Academic CV ↗</a></div>' : '');
}
document.querySelector('main').innerHTML = key==='home' ? landing() : profile ? cv() : collection();
if(location.hash==='#cvs') document.querySelector('#cvs')?.scrollIntoView();
