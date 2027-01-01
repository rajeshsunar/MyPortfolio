// Works without AI: answers common questions and scores a job post, using only content.js.
// ai.js uses it when the AI is off or busy. api/chat.js uses the score and the skill check too, so both count the same way.
import { person, projects, designs, skills, cv, timeline } from './content.js';

/* ---------- Skills a job post may ask for ---------- */
// [name, how it is written in a job post]. Whether Rajesh has it is looked up in `skills`, so a new skill there counts at once.
const TERMS = [
  ['Python', /\bpython\b/i], ['pandas', /\bpandas\b/i], ['NumPy', /\bnumpy\b/i], ['scikit-learn', /scikit|\bsklearn\b/i], ['Machine learning', /machine learning|\bML\b/], ['Statistics', /statistic/i],
  ['Data cleaning', /data (clean|clear|wrangl|prepar|preprocess)|clean(ing)? data/i], ['Data visualisation', /visuali[sz]ation|dashboards?\b|\bcharts?\b/i], ['Excel', /\bExcel\b|\bexcel (sheet|skill)|spreadsheet/], ['SQL', /\bSQL\b/i], ['PostgreSQL', /postgres/i], ['MySQL', /mysql/i], ['Power BI', /power ?bi\b/i], ['Tableau', /tableau/i], ['Jupyter', /jupyter/i], ['R', /\bR\b(?![&'’.])/],
  ['Deep learning', /deep learning|neural network/i], ['PyTorch', /pytorch/i], ['TensorFlow', /tensorflow|keras/i], ['NLP', /\bNLP\b|natural language/i], ['Generative AI', /generative ai|\bLLMs?\b/i], ['Spark', /\bspark\b/i], ['Airflow', /airflow/i], ['MongoDB', /mongo/i],
  ['AWS', /\bAWS\b|amazon web services/i], ['Azure', /\bazure\b/i], ['Google Cloud', /\bGCP\b|google cloud/i], ['CI/CD', /\bCI ?\/ ?CD\b|continuous (integration|delivery|deployment)/i], ['GitHub Actions', /github actions/i], ['Jenkins', /jenkins/i], ['Terraform', /terraform/i], ['Docker', /docker/i], ['Kubernetes', /kubernetes|\bk8s\b/i], ['Linux', /linux|\bubuntu\b/i], ['Ansible', /ansible/i],
  ['JavaScript', /javascript/i], ['TypeScript', /typescript/i], ['HTML', /\bhtml/i], ['CSS', /\bcss/i], ['React', /\breact(\.?js)?\b(?! (to|quick))/i], ['Next.js', /\bnext\.?js\b/i], ['Node.js', /\bnode(\.?js)?\b/i], ['Angular', /\bangular/i], ['Vue', /\bvue/i], ['FastAPI', /fastapi/i], ['Django', /django/i], ['Flask', /\bflask\b/i], ['REST APIs', /\brest(ful)?\b(?= ?api)|\bapis?\b(?! test)/i], ['Git', /\bgit(hub|lab)?\b/i], ['WordPress', /wordpress/i],
  ['Java', /\bjava\b/i], ['Spring', /spring ?boot|\bspring framework/i], ['C#', /\bC#|\.NET\b/i], ['C++', /\bC\+\+/i], ['C', /\bC\b(?![+#’'])/], ['PHP', /\bphp\b|laravel/i], ['Go', /\bgolang\b/i], ['Kotlin', /kotlin/i], ['Swift', /\bSwift\b/], ['Flutter', /flutter/i],
  ['Manual testing', /manual test/i], ['Test case design', /test (case|plan|scenario)/i], ['Functional testing', /functional test|regression test/i], ['Test automation', /(automated|automation) test|test automation/i], ['Selenium', /selenium/i], ['API testing', /api test/i], ['Postman', /postman/i], ['Katalon', /katalon/i], ['Cypress', /cypress/i], ['Playwright', /playwright/i], ['JMeter', /jmeter|performance test|load test/i], ['Appium', /appium|mobile (app )?test/i], ['REST Assured', /rest[- ]?assured/i], ['OWASP ZAP', /owasp|\bzap\b/i], ['Jira', /\bjira\b/i], ['Bug reporting', /(bug|defect)s?\b/i], ['Test documentation', /test (report|documentation)/i],
  ['Figma', /figma/i], ['Canva', /canva\b/i], ['Photoshop', /photoshop|illustrator|adobe/i], ['UI/UX design', /\bUI ?\/ ?UX\b|\bUX\b|user experience|\bUI design/i], ['Content creation', /content (creation|creator|writing|plan)|social media/i], ['Presentations', /presentation/i], ['Team coordination', /team ?work|coordinat|collaborat|leadership|lead(ing)? a team/i], ['Communication', /communicat/i], ['Training and workshops', /\bworkshops?\b|\bteach|train(ing)? (others|students|users|staff)/i],
];
const SOFT = ['Communication', 'Team coordination', 'Content creation', 'Data visualisation', 'Statistics', 'Machine learning', 'Bug reporting', 'Presentations', 'Training and workshops', 'UI/UX design', 'Test case design', 'Test documentation'];
const all = k => Object.values(skills).flatMap(g => g[k] || []), used = all('used'), basic = [...all('basic'), ...all('learning')];
const level = re => used.some(s => re.test(s)) ? 'yes' : basic.some(s => re.test(s)) ? 'partly' : 'no';
const terms = text => TERMS.filter(([, re]) => re.test(text)).map(([name, re]) => ({ name, re, has: level(re) }));
// true when a text names only skills that are not in the portfolio
export const lacks = text => { const t = terms(text); return t.length > 0 && t.every(x => x.has === 'no'); };

// A full match counts 1, a basic one a half. Rounded to 5, because it is only an estimate. Under three requirements there is nothing to measure
function scoreOf(list) {
  if (list.length < 3) return null;
  return Math.round(list.reduce((n, x) => n + ({ yes: 1, partly: .5 }[x.has] || 0), 0) / list.length * 20) * 5;
}
export function grouped(list) {
  const names = has => list.filter(x => x.has === has).map(x => x.name);
  return { score: scoreOf(list), met: names('yes'), partly: names('partly'), missing: names('no') };
}

/* ---------- Job matcher ---------- */
const JOBS = cv.sections.find(s => s.title === 'Experience').entries;
export const jobTitles = JOBS.map(j => j.title);
const textOf = p => [p.title, p.category, p.tools, p.short, p.did, p.problem, p.brief, p.result, p.pieces && 'graphic design'].join(' ');
const and = l => l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} and ${l.at(-1)}`;
export function matchJob(text) {
  const asked = terms(text), have = asked.filter(x => x.has !== 'no'), g = grouped(asked);
  const rank = (list, say, n) => list.map(x => ({ x, hit: have.filter(t => t.re.test(say(x))).map(t => t.name) })).filter(r => r.hit.length).sort((a, b) => b.hit.length - a.hit.length).slice(0, n);
  const why = hit => `Shows ${and(hit.slice(0, 4))}.`;
  return { ...g,
    summary: !asked.length ? 'I couldn’t find any skills I know in that text. Paste the part of the job post that lists the tasks and requirements.'
      : `Skills found in the post: ${asked.length}. Backed by projects or jobs: ${g.met.length}. Basic or course level: ${g.partly.length}. Not on this portfolio: ${g.missing.length}.`,
    matches: rank([...projects.filter(p => !p.draft), ...designs], textOf, 3).map(({ x, hit }) => ({ id: x.id, why: why(hit) })),
    experience: rank(JOBS, j => [j.sub, ...j.points].join(' '), 2).map(({ x, hit }) => ({ title: x.title, why: why(hit) })) };
}

/* ---------- Questions ---------- */
const first = person.name.split(' ')[0], entry = (section, start) => cv.sections.find(s => s.title.startsWith(section)).entries.find(e => (e.title || e.label).startsWith(start));
const job = start => { const j = entry('Experience', start); return `${j.sub} at ${j.title}, ${j.when}. From the resume: “${j.points.slice(0, 2).join('. ')}.”`; };
const show = id => { const p = projects.find(p => p.id === id); return `${p.title}: ${p.short} In ${first}’s words: “${p.did} ${p.result}”`; };
const line = name => entry('Technical Skills', name).text;
const OPEN = `${first} is looking for ${person.looking[0].toLowerCase()}${person.looking.slice(1)}`;
const EVIDENCE = [
  [/analyst|data/i, `${first} has cleaned real datasets, run statistical tests and made charts, in the NPL match predictor and at CERAD. SQL and Power BI are at course level.`],
  [/\bqa\b|test|quality/i, `${first} has written test cases, automated a signup flow with Selenium and reported a defect, with a public test report.`],
  [/devops|cloud/i, `${first} has built a private network on AWS, set up deployment pipelines and tested a CloudWatch alarm.`],
  [/web|front|software|developer/i, `${first} works with JavaScript, TypeScript and FastAPI, and has managed a WordPress website for two years.`]];
// The first line that fits gives the answer, so the narrow ones come first
const ANSWERS = [
  [/^\W*(hi|hello|hey|namaste)\b/i, () => `Hi! Ask me about ${first}’s projects, skills, experience or availability.`],
  [/graduat|finish (college|university)|degree|\bstud(y|ies|ying)\b|college|university|education/i, () => `${first} studies BSc Computer Science with a data science concentration at King’s College, Nepal, and is expected to graduate in October 2027.`],
  [/(good fit|suit(able|ed)|\bfit\b|right for|qualified|hire).*(intern|analyst|engineer|developer|tester|\bqa\b|devops|scientist|role|job|position)/i, q => `${(EVIDENCE.find(([re]) => re.test(q)) || [, ''])[1]} ${OPEN} For a closer check, paste the job post into the matcher on this page.`],
  [/availab|open to|looking for|\bhire\b|hiring|internship|trainee|full.?time|part.?time/i, () => `${OPEN} The contact form is the best way to talk about dates.`],
  [/samaanta|digital team|leadership|\blead(s|er)?\b|manage[ds]? (a )?team/i, () => job('Samaanta')],
  [/\bole\b|robot|teach|\biot\b/i, () => job('Open Learning')], [/cerad|enumerator|brick/i, () => job('CERAD')],
  [/sajilo/i, () => show('sajilo-bank')],
  [/\bqa\b|quality assurance|\btest(s|er|ing)?\b/i, () => `${line('Quality assurance')}. The best example is the signup test automation: 6 test cases written, automated in Selenium and documented, with one defect reported.`],
  [/baaki|bookkeep/i, () => show('baaki-ko-sanga')], [/trading|stock/i, () => show('trading-simulator')],
  [/\bnpl\b|cricket|predict|data (science|analy)|machine learning|\bml\b/i, () => show('npl-predictor')],
  [/cloud|devops|\baws\b|azure|ci ?\/? ?cd|pipeline/i, () => show('cicd-cloud')],
  [/design|figma|canva|poster/i, () => `${line('Design')}. The Graphic design section shows ${and(designs.map(d => d.title))}.`],
  [/award|won|\bwin|certificat|course/i, () => `${entry('Awards', 'Awards').text}. Certificates and training: ${entry('Awards', 'Certificates').text}.`],
  [/contact|reach|linkedin|github/i, () => 'Use the contact form below. GitHub and LinkedIn are linked there too.'],
  [/speak|languages/i, () => `${first} speaks ${person.languages}.`], [/where|based|\blive|location/i, () => `${first} is based in ${person.based}.`],
  [/\bskills?\b|tech(nolog(y|ies)|nical)?\b|stack|good at/i, () => `Backed by projects: ${used.slice(0, 5).join(', ')}, AWS, GitHub Actions, JavaScript, FastAPI and Selenium. The Skills section has the full list.`],
  [/experience|worked|\bjobs?\b/i, () => `${JOBS.map(j => `${j.sub.split(' (')[0]} at ${j.title} (${j.when})`).join('; ')}.`],
  [/projects?\b|portfolio|built/i, () => `The main ones are ${and(projects.filter(p => p.featured && !p.draft).map(p => p.title))}. Each has a case study in the Projects section.`],
  [/who (is|are)|about (rajesh|him|her|them|you)|yourself/i, () => `${person.name}: ${person.role} ${timeline.at(-1).text}`],
];
export function answer(question) {
  // "Does Rajesh know Java?" gets a straight answer about that one skill
  const asked = terms(question).filter(t => !SOFT.includes(t.name));
  if (asked.length && /\b(know|knows|use|uses|used|using|done|familiar|experienced?|skilled|learn|with|in)\b/i.test(question)) return asked.slice(0, 3).map(t => {
    if (t.has === 'no') return `${t.name} isn’t listed on this portfolio.`;
    const where = projects.filter(p => !p.draft && t.re.test(textOf(p))).slice(0, 3).map(p => p.title);
    return `${t.has === 'yes' ? `Yes, ${first} has used ${t.name}` : `${first} knows ${t.name} at a basic or course level`}${where.length ? `. It appears in ${and(where)}` : ''}.`;
  }).join(' ');
  const hit = ANSWERS.find(([re]) => re.test(question));
  return hit ? hit[1](question).trim() : 'I can’t answer that without the AI. Try asking about projects, skills, experience or availability, or use the contact form below.';
}
