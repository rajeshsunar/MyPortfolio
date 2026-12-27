// Everything the site says lives here. Edit this file and the whole page updates.
// The AI chat and the project matcher read from this file too.
export const person = {
  name: 'Rajesh Sunar',
  role: 'Computer Science student (Data Science) at King’s College, Nepal, affiliated with Westcliff University. Final year, graduating October 2027.',
  based: 'Kathmandu, Nepal',
  languages: 'English, Nepali, Hindi',
  looking: 'Internships and traineeships in AI, data science, DevOps and web development.',
};

export const kinds = {
  dev:      { name: 'AI and data', line: 'Models, data cleaning and dashboards in Python, Excel and Power BI.' },
  design:   { name: 'Design',      line: 'Presentations, social media graphics and bilingual type in English and Nepali.' },
  learning: { name: 'Teaching',    line: 'Robotics, IoT and career sessions for students in Nepal.' },
  client:   { name: 'Web and cloud', line: 'Websites, CI/CD pipelines and deployments on AWS, Azure and Vercel.' },
};

// art: a small block picture. a = ink, b = white, c = blue, a dot is empty.
export const projects = [
  { id: 'npl-predictor', kind: 'dev', title: 'NPL match predictor', year: '2025', tools: 'Python, scikit-learn, Jupyter',
    short: 'A logistic regression model that predicts NPL 2025 match outcomes.',
    problem: 'I wanted to see how far simple match data could go in predicting cricket results.',
    did: 'I collected match data, cleaned it and trained a logistic regression model in Python.',
    result: 'The model and notebook are on my GitHub as NPL_Predictor.',
    art: ['..............','.aaaaaaaaaaaa.','.a..........a.','.a.......cc.a.','.a.....cc...a.','.a...cc.....a.','.a.cc.......a.','.aaaaaaaaaaaa.','..............'] },
  { id: 'cerad-data', kind: 'dev', title: 'Brick startup field data', year: '2023', tools: 'Excel, Power BI',
    short: 'Cleaned and summarised about 10,000 survey records for CERAD.',
    problem: 'Researchers needed clean data on about 100 brick-producing startups in western Nepal.',
    did: 'As a data enumerator I collected field data, cleaned it and built summaries and business projections with a senior researcher.',
    result: 'The cleaned dataset and summaries fed the team’s analysis.',
    art: ['..............','..........cc..','..........cc..','......aa..cc..','......aa..cc..','..aa..aa..cc..','..aa..aa..cc..','..aa..aa..cc..','aaaaaaaaaaaaaa'] },
  { id: 'student-system', kind: 'client', title: 'Student management system', year: '2025', tools: 'Python, FastAPI',
    short: 'An API for keeping student records, built with FastAPI.',
    problem: 'I wanted to learn how a real backend handles records end to end.',
    did: 'I built REST endpoints in FastAPI to add, update, find and remove student records.',
    result: 'The code is on my GitHub as Student-Management-System-Using-Python-FastAPI.',
    art: ['..aaaaaaaaaa..','..abbbbbabba..','..aaaaaaaaaa..','..abbbaaabba..','..aaaaaaaaaa..','cccccccccccccc','..abbbbbabba..','..aaaaaaaaaa..','..a.aa.aa.aa..'] },
  { id: 'cicd-cloud', kind: 'client', title: 'CI/CD and cloud deployments', year: '2026', tools: 'GitHub Actions, Terraform, Docker, AWS, Azure',
    short: 'Pipelines that ship apps to AWS, Azure and Vercel on every push.',
    problem: 'I wanted deployments that happen the same way every time, without manual steps.',
    did: 'I set up GitHub Actions, Azure DevOps and Jenkins pipelines, Terraform on Azure, and deployed apps to S3, EC2 and Vercel.',
    result: 'The work is on my GitHub as CICD-Project and S3-bucket.',
    art: ['......cc......','.....cccc.....','..bbbbbbbbbb..','.bbbbbbbbbbbb.','bbbbbbbbbbbbbb','......aa......','..aa..aa..aa..','..aaaaaaaaaa..','..............'] },
  { id: 'samaanta-web', kind: 'client', title: 'Samaanta Foundation website', year: '2023–now', tools: 'WordPress, Divi',
    short: 'I look after the foundation’s website and digital presence.',
    problem: 'A nonprofit needs its site current, fast and easy to read for donors and students.',
    did: 'I maintain the WordPress site, update content and improve layouts with Divi Builder.',
    result: 'The site stays up to date and issues get fixed quickly.',
    art: ['......cc......','......cc......','....bbbbbb....','..bbbbbbbbbb..','..babbabbabb..','..aaaaaaaaaa..','bbbbbbbbbbbbbb','babbabbabbabbb','aaaaaaaaaaaaaa'] },
  { id: 'samaanta-digital', kind: 'design', title: 'Samaanta digital team', year: '2024–now', tools: 'Canva, Figma',
    short: 'I lead the team behind Samaanta’s social media, including the One More Fellow campaign.',
    problem: 'Posts from writers, designers and editors need to stay on theme and get approved before they go out.',
    did: 'I coordinate writing, design and video editing, and route finished posts to the board for approval.',
    result: 'The foundation’s social media follows one look and one approval path.',
    art: ['......aa......','...a..aa..a...','.....aaaa.....','.a.aaaaaaaa.a.','...aaaaaaaa...','cccccccccccccc','bbccbbccbbccbb','bbccbbccbbccbb','.b..........b.'] },
  { id: 'what-after-see', kind: 'design', title: 'What After SEE? deck', year: '2026', tools: 'Canva',
    short: 'A career guidance deck on study options and scholarships after SEE.',
    problem: 'Students and parents after SEE often don’t know which paths and scholarships exist.',
    did: 'I designed the deck and facilitated the session for students and parents.',
    result: 'One deck now covers study options and scholarships in plain language.',
    art: ['..aaaaaaaaaa..','..abbbbbbbba..','..abccccccba..','..abbbbbbbba..','..abccccbbba..','..abbbbbbbba..','..aaaaaaaaaa..','......aa......','....aaaaaa....'] },
  { id: 'ole-robotics', kind: 'learning', title: 'Robotics fellowship', year: '2025–26', tools: 'Arduino, IoT kits',
    short: 'Robotics and IoT training in government schools in Lalitpur.',
    problem: 'Students and teachers in community schools rarely get hands-on time with robotics.',
    did: 'As an OLE Nepal fellow I designed and ran hands-on workshops for students and teachers.',
    result: 'Students built and tested their first robots and sensors.',
    art: ['.....aaaa.....','....a....a....','..aaaaaaaaaa..','..abbaaaabba..','..abcbaabcba..','..aaaaaaaaaa..','..aa.aaaa.aa..','.....a..a.....','....aa..aa....'] },
];

export const skills = {
  dev: ['Python', 'SQL', 'Excel', 'Power BI', 'Jupyter'],
  design: ['Figma', 'Canva', 'Bilingual type', 'Presentations'],
  learning: ['Robotics', 'IoT', 'Workshops'],
  client: ['HTML, CSS, JS', 'WordPress', 'FastAPI', 'AWS', 'Azure', 'Docker', 'Terraform', 'GitHub Actions'],
};

export const timeline = [
  { year: '2023', title: 'Started my BSc in Computer Science', text: 'King’s College, with a data science concentration. Joined Samaanta’s digital team.' },
  { year: '2023', title: 'Field data at CERAD', text: 'Cleaned and summarised about 10,000 records on brick startups.' },
  { year: '2024', title: 'Led Samaanta’s digital team', text: 'Also ran communications for the Hackademia hackathon.' },
  { year: '2025', title: 'Ideathon winner and robotics fellow', text: 'Won the Apex Code & Combat 2025 ideathon, then taught robotics with OLE Nepal.' },
  { year: '2026', title: 'Cloud, DevOps and AI', text: 'Built CI/CD pipelines and joined the ANAIS AI school.' },
  { year: '2027', title: 'Graduating in October', text: 'Looking for an internship or traineeship now.' },
];

export const services = [
  { title: 'Presentation and graphic design', text: 'Decks, posters and social media graphics in Canva and Figma.', get: 'You get editable files and ready-to-post images.' },
  { title: 'English and Nepali typography', text: 'Designs that use Latin and Devanagari scripts together cleanly.', get: 'You get layouts that read well in both languages.' },
  { title: 'WordPress websites', text: 'A site you can update yourself, built and looked after with WordPress and Divi.', get: 'You get the live site and a short guide.' },
];

export const certificates = ['Intermediate Python for Data Science (DataCamp)', 'AWS Academy Cloud Foundations', 'DevOps and CI/CD (King’s College)', 'IoT hands-on training (King’s College)', 'UI/UX design in Figma (King’s College)', 'Intermediate SQL, 8 weeks (King’s College)'];
