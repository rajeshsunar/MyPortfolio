// Almost everything the site says lives here; the longer case studies are in cases.js. Edit this file and the whole page updates.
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
  design:   { name: 'Design',      line: 'Presentations, social media graphics and campaign visuals in Canva and Figma.' },
  learning: { name: 'Teaching',    line: 'Robotics, IoT and career sessions for students in Nepal.' },
  client:   { name: 'Web and cloud', line: 'Websites, CI/CD pipelines and deployments on AWS, Azure and Vercel.' },
  qa:       { name: 'Quality assurance', line: 'Test cases, automated checks and bug reports.' },
};

// Logos. Entries, projects and design groups point here with org: ['id'], at most two. Delete a line and that logo is gone everywhere; only the name in the text stays.
// logo: a file in img/logos/, with its width and height. url is optional: the website, linked in the full views only.
export const orgs = [
  { id: 'kings-college', name: 'King’s College', logo: 'kings-college.webp', width: 54, height: 80 },
  { id: 'samaanta', name: 'Samaanta Foundation', logo: 'samaanta.webp', width: 400, height: 105 },
  { id: 'ole-nepal', name: 'OLE Nepal', logo: 'ole-nepal.webp', width: 579, height: 132 },
  { id: 'cerad', name: 'CERAD', logo: 'cerad.webp', width: 340, height: 119 },
  { id: 'apex-college', name: 'Apex College', logo: 'apex-college.webp', width: 508, height: 179 },
  { id: 'anais', name: 'Annual Nepal AI School', logo: 'anais.webp', width: 500, height: 133 },
  { id: 'maakre', name: 'Maakre Transport', logo: 'maakre.svg', width: 121, height: 32 },
  { id: 'bright-horizon', name: 'Bright Horizon Children’s Home', logo: 'bright-horizon.webp', width: 318, height: 400 },
];

// year and links are optional. links: buttons in the project view, each with a name and a url.
// gallery is optional: the design group (see designs) that shows the pieces of this project.
// featured: true puts a project in the large list at the top, in the order they appear here. It then needs a category and a cover.
//   cover: { img, size: [width, height], alt } is a picture in img/work/. { flow: [steps] } draws a small diagram. { todo: 'text' } shows a marked gap.
// toolsName is optional: other words for "Built with", for a project that was planned and not built.
// draft: true marks a project whose facts are still missing. It then comes last in the large list and stays out of the job matcher.
// study: true means cases.js has a case study with the same id.
// art: a small block picture. a = ink, b = white, c = blue, a dot is empty.
export const projects = [
  { id: 'npl-predictor', kind: 'dev', featured: true, study: true, category: 'Data science, machine learning', title: 'NPL match predictor', year: '2025', tools: 'Python, pandas, scikit-learn, SciPy, statsmodels, Streamlit',
    cover: { img: 'npl-roc', size: [1200, 900], alt: 'ROC curve of the team’s logistic regression model, with an area under the curve of 0.81, above the dashed line for random chance' },
    short: 'A group project that predicts which side wins a Nepal Premier League match.',
    problem: 'The team wanted to see how far match data could go in predicting cricket results.',
    did: 'I cleaned the ball-by-ball match data, ran chi-square tests on factors linked to winning, and made the charts.',
    result: 'The team’s logistic regression model reached about 70% accuracy and runs in a Streamlit app. Always guessing the more common result would score about 52%.',
    links: [{ name: 'Code on GitHub', url: 'https://github.com/rajeshsunar/NPL_Predictor' }],
    art: ['..............','.aaaaaaaaaaaa.','.a..........a.','.a.......cc.a.','.a.....cc...a.','.a...cc.....a.','.a.cc.......a.','.aaaaaaaaaaaa.','..............'] },
  { id: 'cicd-cloud', kind: 'client', featured: true, study: true, category: 'Cloud computing, DevOps', title: 'Cloud and CI/CD', year: '2025–26', tools: 'AWS, Azure, Azure DevOps, GitHub Actions, Jenkins, Terraform, Docker, Linux',
    cover: { flow: ['Push to GitHub', 'GitHub Actions', 'Sync files', 'Live on AWS S3'] },
    short: 'Servers, private networks and pipelines on AWS and Azure.',
    problem: 'I wanted deployments that happen the same way every time, without manual steps.',
    did: 'I deployed a static site on S3 and a full application on EC2, and built a VPC with public and private subnets. I worked with pipelines in Jenkins and Azure DevOps, used Terraform for Azure resources and ran Docker containers locally.',
    result: 'I set up automated deployments to Azure and Vercel, and a CloudWatch alarm for CPU above 80% that I tested by putting the server under load.',
    links: [{ name: 'Pipeline on GitHub', url: 'https://github.com/rajeshsunar/S3-bucket' }],
    art: ['......cc......','.....cccc.....','..bbbbbbbbbb..','.bbbbbbbbbbbb.','bbbbbbbbbbbbbb','......aa......','..aa..aa..aa..','..aaaaaaaaaa..','..............'] },
  { id: 'baaki-ko-sanga', kind: 'client', featured: true, study: true, category: 'Application development', title: 'Baaki Ko Sanga', year: '2026', tools: 'Next.js, TypeScript, FastAPI, PostgreSQL',
    cover: { img: 'baaki-login', size: [1280, 800], alt: 'Sign-in page of Baaki Ko Sanga in Nepali, with a switch for English' },
    short: 'A bookkeeping app for small shops, made by a mentorship project team.',
    problem: 'Small shops need a simple way to keep sales records, also when the owner does not read easily.',
    did: 'I wrote the problem statement, PESTEL analysis and stakeholder definitions. I also designed Nepali and English screens for sales records and PAN invoices, with voice input.',
    result: 'The team and I checked the idea through field research, did SWOT and competitor analyses, and developed marketing strategies. The app is online.',
    links: [{ name: 'Open the app (sign-up needed)', url: 'https://baakikosanga.vercel.app/' }, { name: 'Code on GitHub', url: 'https://github.com/rajeshsunar/baakikosanga' }],
    art: ['..............','.cccccccccccc.','.ccbbccbbccbb.','..a........a..','..a.bbbb.a.a..','..a......a.a..','..a.bbbb.a.a..','..a......a.a..','aaaaaaaaaaaaaa'] },
  { id: 'sajilo-bank', kind: 'qa', featured: true, study: true, category: 'Quality assurance, CI/CD planning', title: 'Sajilo Bank', tools: 'Appium, REST Assured, JMeter, OWASP ZAP, Jenkins, GitHub Actions', toolsName: 'Tools chosen',
    cover: { flow: ['Automation strategy', 'Tool choices', 'Pipeline design', 'Manual and automated split'] },
    short: 'A team plan for testing a hypothetical mobile banking app for Nepal, which I led.',
    problem: 'Sajilo Bank is a hypothetical mobile banking app for Nepal. The team had to decide how to test it: what to automate, with which tools, and what to check by hand.',
    did: 'I was the team lead of a five-person team and delegated tasks, with work shared on each part. I also owned the test automation and CI/CD planning.',
    result: 'An automation strategy, a set of tools and a pipeline design. This was planning work for a hypothetical app, so no tests were executed. I know the testing tools from class.',
    art: ['......aa......','....aaaaaa....','..aaaaaaaaaa..','aaaaaaaaaaaaaa','..bb..bb..bb..','..bb..bb..bb..','..bb..cc..bb..','..bb..cc..bb..','aaaaaaaaaaaaaa'] },
  { id: 'signup-automation', kind: 'qa', study: true, title: 'Signup test automation', year: '2026', tools: 'Python, Selenium',
    short: 'Automated tests for a five-step signup flow, with a test report.',
    problem: 'A long signup with an email code is slow and easy to get wrong when tested by hand.',
    did: 'I wrote the test cases and the Selenium script, which also reads the one-time code from Gmail, and documented the run in a test report.',
    result: 'All 6 test cases passed, and I reported one low-severity defect: a spelling mistake in the form.',
    links: [{ name: 'Code and report on GitHub', url: 'https://github.com/rajeshsunar/rajeshsunar-Signup-Automation' }],
    art: ['..............','............c.','...........cc.','..........cc..','.a.......cc...','.aa.....cc....','..aa...cc.....','...aa.cc......','....aac.......'] },
  { id: 'cerad-data', org: ['cerad'], kind: 'dev', title: 'Brick startup field data', year: '2023–24', tools: 'Excel',
    short: 'Collected field data and cleaned about 10,000 records for CERAD.',
    problem: 'Researchers needed clean data on about 100 brick-making startups in western Nepal.',
    did: 'As a data enumerator I collected field data and cleaned the dataset in Excel.',
    result: 'I prepared summaries of what was working and what was not, and helped a senior researcher with business projections.',
    art: ['..............','..........cc..','..........cc..','......aa..cc..','......aa..cc..','..aa..aa..cc..','..aa..aa..cc..','..aa..aa..cc..','aaaaaaaaaaaaaa'] },
  { id: 'trading-simulator', kind: 'dev', title: 'Portfolio and auto-trading simulator', tools: 'Python, yfinance, pandas, NumPy, Matplotlib, Streamlit',
    short: 'A rule-based system that screens US stocks and simulates trades.',
    problem: 'A course project about matching a stock portfolio to how much risk a client can take.',
    did: 'Built a rule-based system in Python that screens US stocks and recommends a portfolio by client risk profile.',
    result: 'It simulates buy and sell orders at target prices.',
    links: [{ name: 'Code on GitHub', url: 'https://github.com/rajeshsunar/Portfolio-Management-and-Auto-Trading-Simulator' }],
    art: ['............c.','............c.','.........c.ccc','...c.....c.ccc','...c....ccc.c.','.a.ccc..ccc.c.','aaaccc.a.c....','aaa.c.aaa.....','.a....aaa.....'] },
  { id: 'student-system', kind: 'client', title: 'Student management system', year: '2025', tools: 'Python, FastAPI, Streamlit, Docker',
    short: 'An API for keeping student records, built with FastAPI.',
    problem: 'I wanted to learn how a real backend handles records end to end.',
    did: 'I built REST endpoints in FastAPI to add, update, find and remove student records.',
    result: 'It works with a small Streamlit interface, and both run together with Docker Compose. Records are kept in memory, so there is no database yet.',
    links: [{ name: 'Code on GitHub', url: 'https://github.com/rajeshsunar/Student-Management-System-Using-Python-FastAPI' }],
    art: ['..aaaaaaaaaa..','..abbbbbabba..','..aaaaaaaaaa..','..abbbaaabba..','..aaaaaaaaaa..','cccccccccccccc','..abbbbbabba..','..aaaaaaaaaa..','..a.aa.aa.aa..'] },
  { id: 'samaanta-web', org: ['samaanta'], kind: 'client', title: 'Samaanta Foundation website', tools: 'WordPress, Divi',
    short: 'I managed the foundation’s WordPress website for two years.',
    problem: 'A nonprofit needs its site current, fast and easy to read for donors and students.',
    did: 'I managed the WordPress site and improved its pages with Divi Builder.',
    result: 'I looked after the site for two years as part of the foundation’s digital team.',
    art: ['......cc......','......cc......','....bbbbbb....','..bbbbbbbbbb..','..babbabbabb..','..aaaaaaaaaa..','bbbbbbbbbbbbbb','babbabbabbabbb','aaaaaaaaaaaaaa'] },
  { id: 'samaanta-digital', org: ['samaanta'], kind: 'design', study: true, title: 'Samaanta digital team', year: '2024–now', tools: 'Canva, Figma', gallery: 'one-more-fellow',
    short: 'I lead the team behind Samaanta’s social media, including the One More Fellow campaign.',
    problem: 'Posts from writers, designers and editors need to stay on theme and get approved before they go out.',
    did: 'I coordinate writing, design and video editing, and route finished posts to the board for approval.',
    result: 'The foundation’s social media follows one look and one approval path.',
    art: ['......aa......','...a..aa..a...','.....aaaa.....','.a.aaaaaaaa.a.','...aaaaaaaa...','cccccccccccccc','bbccbbccbbccbb','bbccbbccbbccbb','.b..........b.'] },
  { id: 'what-after-see', kind: 'design', title: 'What After SEE? deck', year: '2026', tools: 'Canva', gallery: 'presentations',
    short: 'A career guidance deck on study options and scholarships after SEE.',
    problem: 'Students and parents after SEE often don’t know which paths and scholarships exist.',
    did: 'I designed the deck and facilitated the session for students and parents.',
    result: 'One deck now covers study options and scholarships in plain language.',
    art: ['..aaaaaaaaaa..','..abbbbbbbba..','..abccccccba..','..abbbbbbbba..','..abccccbbba..','..abbbbbbbba..','..aaaaaaaaaa..','......aa......','....aaaaaa....'] },
  { id: 'ole-robotics', org: ['ole-nepal'], kind: 'learning', study: true, title: 'Robotics fellowship', year: '2025–26', tools: 'Artec/Studuino kits, block-based coding, sensors',
    short: 'Robotics and IoT training in government schools in Lalitpur.',
    problem: 'Students and teachers in government schools rarely get hands-on time with robotics.',
    did: 'As an OLE Nepal fellow I trained students and teachers, and ran hands-on workshops for learners with little or no technical background.',
    result: 'I also helped organise the Yala Mayor’s Cup, an inter-school robotics challenge: challenge ideas, robotics kits, logistics and communication with schools.',
    art: ['.....aaaa.....','....a....a....','..aaaaaaaaaa..','..abbaaaabba..','..abcbaabcba..','..aaaaaaaaaa..','..aa.aaaa.aa..','.....a..a.....','....aa..aa....'] },
];

// Graphic design work: the section on the home page, the full view, the AI and the job matcher all use this list, in this order.
// Each group has its own link: #design-id. year, for and result are optional.
// pieces: the first one is the large lead picture. file: two WebP files in img/design/, file.webp (up to 2000px, never enlarged) and file-s.webp (up to 900px).
// size: width and height of the large one. note: an extra line about one piece. video: 'file.mp4' in img/design/, the picture is then its cover.
// hidden: true removes a piece everywhere on the site, also from the AI. Blur every QR code before you add a picture.
export const designs = [
  { id: 'one-more-fellow', org: ['samaanta'], title: 'One More Fellow', for: 'For Samaanta Foundation', year: '2025–26', tools: 'Canva and Figma', stickers: true,
    short: 'Banners, a post, a hike poster and stickers for a campaign to fund one more student.',
    brief: 'A fundraising campaign, led by fellows, to fund one more student.',
    did: 'I designed the banners for 2026 and 2027, the 2027 post, the hike poster and the nine stickers.',
    result: 'The fundraising team I was part of raised NPR 11 lakh in 2026.',
    pieces: [
      { file: 'one-more-fellow-2027', size: [2000, 1414], type: 'Campaign banner, 2027', alt: 'Banner titled One More Fellow 2027, A Fellow-led fundraising campaign 2026, with a student holding a microphone and photos of fellows laid over the portrait' },
      { file: 'one-more-fellow-2027-post', size: [1080, 1350], type: 'Campaign post, 2027', alt: 'The 2027 campaign as a tall post: the title One More Fellow 2027, the same portrait with photos of fellows, and the line Passing on the opportunity we once received' },
      { file: 'one-more-fellow-banner', size: [2000, 1414], type: 'Campaign banner, 2026', alt: 'Banner with a smiling student in a red Samaanta Foundation shirt and the words One More Fellow 2026, Fundraising Campaign 2025' },
      { file: 'hike-for-education', size: [1080, 1440], type: 'Hike for Education poster', alt: 'Poster titled Hike for Education, with a route map from Bhundol and Hattiban to Champadevi, the date 27th Dec and three supporters' },
      { file: 'hike-stickers', size: [1415, 2000], type: 'Sticker sheet', alt: 'Print sheet with nine stickers: hiking boots, mountains, footprints and short lines such as Forward and Upward and Be the Change' },
      { file: 'journey-from-humla', size: [1080, 1080], type: 'Story post', note: 'The story post, “Journey from Humla to AUW”, is separate social media work for Samaanta. It is not part of the campaign.', alt: 'Post with a smiling student holding a camera, titled Journey From Humla to AUW, Sonam Tsokid Lama, with a short text about studying abroad' },
      { file: 'cohort-15-reel', size: [1080, 1350], type: 'Reel', video: 'cohort-15-reel.mp4', note: 'The reel, which welcomes Samaanta’s 15th cohort on a map of Nepal, is also separate social media work.', alt: 'Map of Nepal with the words Samaanta Foundation welcomes its 15th Cohort' },
    ] },
  { id: 'maakre', org: ['maakre'], title: 'Maakre Transport', for: 'Design assignment for a graphic designer job at Maakre Transport, a real transport company in Australia.', year: '2026', tools: 'Canva',
    short: 'Three social posts, each with one clear idea.',
    brief: 'Social media posts for the company: delivery to the door, tracking a load, and the company’s experience.',
    did: 'I designed all three posts.',
    pieces: [
      { file: 'maakre-keeps-you-moving', size: [1080, 1380], type: 'Post: Keeps you moving', alt: 'A red Maakre Transport truck seen from above on a diagonal green road, with the words Keeps you moving, from our warehouse floor to your doorstep' },
      { file: 'maakre-freight-tracking', size: [1080, 1380], type: 'Post: Where’s your freight?', alt: 'The back of a truck inside a phone screen under a road map of Australia, with the words Where’s your freight right now? We can tell you down to the minute' },
      { file: 'maakre-ten-years', size: [1080, 1380], type: 'Post: 10+ years of experience', alt: 'A Maakre Transport truck under a blue evening sky, with the words 10+ years of experience, 80+ vehicles and 3+ warehouse' },
    ] },
  { id: 'infographics', title: 'Infographics', year: '2026', tools: 'Figma',
    short: 'Two pages about Nepal’s medicinal and aromatic plants: how they travel, and why they struggle to meet international standards.',
    brief: 'Explain a complex trade on single pages. “MAP” in these infographics means medicinal and aromatic plants, not a map.',
    did: 'I designed both pages: the map with its routes and symbols, and the layout and icons of the standards page.',
    pieces: [
      { file: 'nepal-transport-map', size: [842, 594], type: 'Transport corridors in Nepal', alt: 'Map of Nepal with collection districts, provincial hubs, trade hubs and border points joined by road and air routes, and a legend' },
      { file: 'nepal-standards', size: [594, 842], type: 'International standards and Nepal’s compliance status', alt: 'Infographic with six gaps and challenges, each with an icon, and six ways to improve joined by arrows' },
    ] },
  { id: 'bright-horizon', org: ['bright-horizon'], title: 'Bright Horizon Children’s Home', for: 'One of my first paid freelance jobs, for the home’s 25th anniversary', tools: 'Figma',
    short: 'Two tall banners that thank the people behind the home.',
    brief: 'Banners for the home’s 25th anniversary, one to thank its partners and one to thank its board.',
    did: 'I designed both banners, with a long text that stays readable over photos.',
    pieces: [
      { file: 'horizon-partners', size: [1000, 2000], type: 'Banner for the partners', alt: 'Tall blue banner with coloured shapes, a thank-you text to partners and board members, and two smiling boys at the bottom' },
      { file: 'horizon-board', size: [1000, 2000], type: 'Banner for the board', alt: 'Tall banner with a thank-you text to the Nepal Board of Trustees over three photos of children' },
    ] },
].map(g => ({ ...g, pieces: g.pieces.filter(p => !p.hidden) })).filter(g => g.pieces.length);

// The Skills section, the AI and the job matcher use this.
// used: there is a project or a job behind it. basic: from a course, or only the basics. learning: what you are learning right now.
// An empty list stays hidden. Only add what you can talk about in an interview.
export const skills = {
  'Data science and AI': {
    used: ['Python', 'pandas', 'NumPy', 'scikit-learn', 'Machine learning', 'Statistical testing', 'Data cleaning', 'Data visualisation', 'Matplotlib', 'Streamlit', 'Jupyter Notebook', 'Excel'],
    basic: ['SQL', 'PostgreSQL', 'MySQL', 'Power BI'], learning: [] },
  'Cloud and DevOps': {
    used: ['AWS (EC2, S3, VPC, EBS, CloudWatch)', 'CI/CD', 'GitHub Actions', 'Jenkins', 'Azure DevOps', 'Terraform', 'Linux', 'Apache', 'Vercel'],
    basic: ['Azure', 'Docker'], learning: [] },
  'Software development': {
    used: ['JavaScript', 'HTML', 'CSS', 'TypeScript', 'Next.js', 'FastAPI', 'REST APIs', 'Git and GitHub', 'WordPress (Divi)'],
    basic: ['C', 'C++'], learning: [] },
  'Quality assurance': {
    used: ['Test case design', 'Functional testing', 'Test automation with Selenium', 'Bug reporting', 'Test documentation'],
    basic: ['Manual testing', 'API testing', 'Postman', 'Katalon Studio', 'Appium', 'REST Assured', 'JMeter', 'OWASP ZAP'], learning: [] },
  'Design and communication': {
    used: ['Figma', 'Canva', 'UI/UX design', 'Content creation', 'Presentations', 'Team coordination', 'Communication', 'Training and workshops'],
    basic: [], learning: [] },
};
// Proof behind a skill: pressing it in the Skills section lists these. The name must be written exactly as in `skills`.
// Each line: [id of a project or design group, what it shows]. A skill without a line here stays a plain tag. Only add what really happened.
export const proof = {
  'Python': [['npl-predictor', 'Cleaned match data and ran tests'], ['signup-automation', 'Wrote the test script'], ['trading-simulator', 'Built the rule-based system'], ['student-system', 'Built the API']],
  'pandas': [['npl-predictor', 'Cleaned ball-by-ball match data'], ['trading-simulator', 'Worked with stock data']],
  'NumPy': [['trading-simulator', 'Part of the tools used']],
  'scikit-learn': [['npl-predictor', 'Used by the team for its model']],
  'Machine learning': [['npl-predictor', 'The team trained a logistic regression model']],
  'Statistical testing': [['npl-predictor', 'Ran chi-square tests on factors linked to winning']],
  'Data cleaning': [['npl-predictor', 'Ball-by-ball data from 64 matches'], ['cerad-data', 'About 10,000 records in Excel']],
  'Data visualisation': [['npl-predictor', 'Made the charts']],
  'Matplotlib': [['trading-simulator', 'Part of the tools used']],
  'Streamlit': [['npl-predictor', 'The team’s model runs in a Streamlit app'], ['trading-simulator', 'Part of the tools used'], ['student-system', 'A small interface for the API']],
  'Excel': [['cerad-data', 'Cleaned about 10,000 records']],
  'PostgreSQL': [['baaki-ko-sanga', 'The database of the team’s app']],
  'AWS (EC2, S3, VPC, EBS, CloudWatch)': [['cicd-cloud', 'Deployed on S3 and EC2, and built a private network']],
  'CI/CD': [['cicd-cloud', 'Automated deployments to AWS, Azure and Vercel'], ['sajilo-bank', 'Designed the pipeline, planning only']],
  'GitHub Actions': [['cicd-cloud', 'Puts a static site on S3 after every push'], ['sajilo-bank', 'Chosen for the pipeline plan']],
  'Jenkins': [['cicd-cloud', 'Worked with pipelines'], ['sajilo-bank', 'Chosen for the pipeline plan']],
  'Azure DevOps': [['cicd-cloud', 'Worked with pipelines']],
  'Terraform': [['cicd-cloud', 'Set up Azure resources']],
  'Linux': [['cicd-cloud', 'Ubuntu and Amazon Linux servers']],
  'Apache': [['cicd-cloud', 'Web server on the Linux machines']],
  'Vercel': [['cicd-cloud', 'Automated deployments']],
  'Azure': [['cicd-cloud', 'Automated deployments']],
  'Docker': [['cicd-cloud', 'Ran containers locally'], ['student-system', 'Runs the API and its interface together']],
  'TypeScript': [['baaki-ko-sanga', 'The team’s app is written in it']],
  'Next.js': [['baaki-ko-sanga', 'The front end of the team’s app']],
  'FastAPI': [['student-system', 'Built the API'], ['baaki-ko-sanga', 'The back end of the team’s app']],
  'REST APIs': [['student-system', 'Endpoints to add, update, find and remove records']],
  'Git and GitHub': [['npl-predictor', 'Code is public'], ['signup-automation', 'Code and report are public'], ['student-system', 'Code is public'], ['cicd-cloud', 'Pipeline is public']],
  'WordPress (Divi)': [['samaanta-web', 'Managed the site for two years']],
  'Test case design': [['signup-automation', 'Wrote 6 test cases']],
  'Functional testing': [['signup-automation', 'Checked a five-step signup']],
  'Test automation with Selenium': [['signup-automation', 'Automated the whole signup']],
  'Bug reporting': [['signup-automation', 'Reported one defect']],
  'Test documentation': [['signup-automation', 'Wrote the test report']],
  'Appium': [['sajilo-bank', 'Chosen for the test plan, no tests run']],
  'REST Assured': [['sajilo-bank', 'Chosen for the test plan, no tests run']],
  'JMeter': [['sajilo-bank', 'Chosen for the test plan, no tests run']],
  'OWASP ZAP': [['sajilo-bank', 'Chosen for the test plan, no tests run']],
  'Figma': [['infographics', 'Two infographics'], ['bright-horizon', 'Two anniversary banners'], ['one-more-fellow', 'Campaign graphics']],
  'Canva': [['one-more-fellow', 'Campaign graphics'], ['maakre', 'Three social posts'], ['what-after-see', 'A career guidance deck']],
  'UI/UX design': [['baaki-ko-sanga', 'Designed Nepali and English screens']],
  'Content creation': [['one-more-fellow', 'Campaign graphics and social posts'], ['samaanta-digital', 'Social media with a team of 12']],
  'Presentations': [['what-after-see', 'Designed the deck and led the session']],
  'Team coordination': [['samaanta-digital', 'Leads a team of 12 fellows'], ['sajilo-bank', 'Led a five-person team']],
  'Communication': [['samaanta-digital', 'The link between staff, board and team'], ['ole-robotics', 'Communication with schools']],
  'Training and workshops': [['ole-robotics', 'Trained students and teachers'], ['what-after-see', 'Session for students and parents']],
};

// Shown as one more line in About. While the list is empty, the line stays hidden. Example: ['First hobby', 'Second hobby']
export const hobbies = [];

export const timeline = [
  { year: '2023', org: ['kings-college'], title: 'BSc Computer Science, King’s College', text: 'Data science concentration, on a full tuition scholarship.' },
  { year: '2023–24', org: ['cerad'], title: 'Data Enumerator, CERAD', text: 'Nov 2023 – Jan 2024. About 100 brick-making startups, about 10,000 records cleaned in Excel.' },
  { year: '2024', org: ['samaanta'], title: 'Digital Team Lead, Samaanta Foundation', study: 'samaanta-digital', text: 'On the team since Jan 2023, lead since Sep 2024. A team of 12 fellows.' },
  { year: '2025', org: ['apex-college'], title: 'Ideathon winner, Apex College', text: 'Won the ideathon at Apex Code & Combat 2025.' },
  { year: '2025–26', org: ['ole-nepal'], title: 'Robotics Fellow, OLE Nepal', study: 'ole-robotics', text: 'Nov 2025 – Feb 2026, government schools in Lalitpur.' },
  { year: '2026', org: ['anais'], title: 'Cloud, AI and a bookkeeping app', text: 'AWS and Azure deployments, selected for the ANAIS AI school, and Baaki Ko Sanga.' },
  { year: '2027', title: 'Graduating in October', text: 'Looking for an internship or traineeship.' },
];

export const services = [
  { title: 'Presentation and graphic design', text: 'Decks, posters and social media graphics in Canva and Figma.', get: 'You get editable files and ready-to-post images.' },
  { title: 'WordPress websites', text: 'A site you can update yourself, built and looked after with WordPress and Divi.', get: 'You get the live site and a short guide.' },
];

export const certificates = ['Intermediate Python for Data Science (DataCamp)', 'AWS Academy Cloud Foundations, 8 weeks', 'SQL, intermediate, 8 weeks (King’s College)', 'DevOps and CI/CD, 2 months (King’s College)', 'UI/UX Design in Figma, 2 months (King’s College)', 'IoT Hands-on Training (King’s College)'];

// The whole CV. The full-screen reader behind the Resume button is built from this.
// If you change it, replace the PDF too, so they say the same.
// entry: title, and if needed url, when (right side), sub (line below), points (list). A row with label is one line, as in Skills.
export const cv = {
  pdf: 'resume/Rajesh-Sunar-Resume.pdf',
  name: 'Rajesh Sunar',
  contact: [{ text: 'Kathmandu, Nepal' }, { text: 'rajeshsunar2021ad@gmail.com', url: 'mailto:rajeshsunar2021ad@gmail.com' }, { text: 'LinkedIn', url: 'https://www.linkedin.com/in/rajesh-sunar-80882b284/' }, { text: 'GitHub', url: 'https://github.com/rajeshsunar' }],
  sections: [
    { title: 'Education', entries: [
      { title: 'King’s College, Nepal', when: '2023 – Present', sub: 'BSc Computer Science, Data Science concentration. Affiliated with Westcliff University. Expected October 2027', points: [
        'Full tuition scholarship through the Samaanta Foundation partnership',
        'Coursework: Artificial Intelligence and Machine Learning, Applied Statistical Analytics, Database Design and Analytics, Python Programming, Linear Algebra, Numerical Methods, Models of Computation, Software Quality and Architecture'] },
      { label: 'Nepal Mega College (2021 – 2023)', text: '+2 Science, as a Samaanta Foundation Fellow' },
      { label: 'Shree Bhotang Devi Secondary School, Sindhupalchok (2010 – 2021)', text: 'SEE' },
    ] },
    { title: 'Projects', entries: [
      { title: 'NPL Match Predictor', url: 'https://github.com/rajeshsunar/NPL_Predictor', sub: 'Group project. Python, pandas, scikit-learn, Streamlit', points: [
        'Cleaned ball-by-ball data from 64 matches (about 15,000 deliveries), ran chi-square tests on factors linked to winning, and made the charts',
        'The team’s logistic regression model reached about 70% accuracy and runs in a Streamlit app'] },
      { title: 'Cloud Deployment and CI/CD', url: 'https://github.com/rajeshsunar/S3-bucket', sub: 'AWS, Azure, Azure DevOps, GitHub Actions, Jenkins, Terraform, Docker, Linux', points: [
        'Deployed a static site on S3 and a full application on EC2; set up automated deployments to Azure and Vercel',
        'Built a VPC with public and private subnets, internet and NAT gateways, route tables and security groups',
        'Tracked CPU, memory and errors in CloudWatch, and tested an 80% CPU alarm by putting the server under load',
        'Worked with pipelines in Jenkins and Azure DevOps, and set up Azure resources with Terraform'] },
      { title: 'Baaki Ko Sanga, Bookkeeping App for Small Shops', url: 'https://github.com/rajeshsunar/baakikosanga', when: '2026', sub: 'Mentorship team project. Next.js, TypeScript, FastAPI', more: { text: 'Try it', url: 'https://baakikosanga.vercel.app/' }, points: [
        'Wrote the problem statement, PESTEL analysis and stakeholder definitions; checked the idea with the team through field research',
        'Designed Nepali and English screens for sales records and PAN invoices, with voice input for owners who do not read easily'] },
      { title: 'Signup Test Automation', url: 'https://github.com/rajeshsunar/rajeshsunar-Signup-Automation', when: '2026', sub: 'Python, Selenium', points: [
        'Automated a multi-step signup, including the email code; wrote 6 test cases and a test report, and logged one defect'] },
      { title: 'Portfolio Management and Auto-Trading Simulator', url: 'https://github.com/rajeshsunar/Portfolio-Management-and-Auto-Trading-Simulator', sub: 'Course project. Python, yfinance, pandas, NumPy', points: [
        'Rule-based system that screens US stocks, recommends a portfolio by client risk profile, and simulates orders at target prices'] },
    ] },
    { title: 'Technical Skills', entries: [
      { label: 'Data', text: 'Python (NumPy, pandas, Matplotlib, scikit-learn), SQL, PostgreSQL, MySQL, Excel, Power BI, Jupyter Notebook' },
      { label: 'Cloud and DevOps', text: 'AWS (EC2, S3, VPC, EBS, CloudWatch), Azure basics, Azure DevOps, GitHub Actions, Jenkins, Terraform, Docker basics, Linux, Apache' },
      { label: 'Software', text: 'JavaScript, TypeScript, HTML/CSS, Next.js, FastAPI, WordPress (Divi), Git/GitHub, C, basic C++' },
      { label: 'Quality assurance', text: 'Manual testing, test case design, API testing with Postman, Selenium; familiar with Katalon Studio' },
      { label: 'Design', text: 'Figma, Canva, social media graphics, presentations, print materials' },
      { label: 'Languages', text: 'Nepali, English, Hindi' },
    ] },
    { title: 'Experience', entries: [
      { title: 'Samaanta Foundation', when: 'Jan 2023 – Present', sub: 'Digital Team Lead (since Sep 2024), previously Digital Team Member', points: [
        'Lead a team of 12 fellows (writers, designers and video/photo editors) who run the foundation’s social media; plan content and delegate work',
        'Take each post from first draft to board approval, and act as the link between staff and the digital team',
        'Design campaign graphics, including the One More Fellow donation campaign; managed the WordPress website for two years'] },
      { title: 'Open Learning Exchange (OLE) Nepal', when: 'Nov 2025 – Feb 2026', sub: 'Robotics Fellow', points: [
        'Trained students and teachers in robotics and IoT at government schools in Lalitpur, using Artec/Studuino kits, block-based coding and sensors',
        'Helped organise the Yala Mayor’s Cup inter-school robotics challenge: challenge ideas, kits, logistics and communication with schools'] },
      { title: 'CERAD', when: 'Nov 2023 – Jan 2024', sub: 'Data Enumerator', points: [
        'Collected field data on about 100 brick-making startups in Western Nepal and cleaned about 10,000 records in Excel',
        'Prepared summaries of what was working, and helped a senior researcher with business projections'] },
    ] },
    { title: 'Leadership and Community', entries: [
      { title: 'Samaanta Foundation Fellow', when: '2021 – Present', points: [
        'Core member of the fundraising team that raised NPR 11 lakh in 2026 to fund one more student fellow; mentor junior fellows'] },
      { label: 'Hackademia, AI Hackathon (Mar 2024 – Apr 2025)', text: 'Documentation Lead; handled sponsor, participant and volunteer communication' },
      { label: 'Learnship Fellow, Cohort 2, CIPL, King’s College (Sep – Nov 2024)', text: 'Explored how learning happens, modern teaching approaches in educational institutions, and teaching methods' },
      { label: 'Hult Prize, King’s College (2024 – 2025)', text: 'Led communication and logistics on the organising committee' },
      { label: 'Impact Week Nepal (2026)', text: 'In a team of five, interviewed rural community members, then built and pitched a prototype for shared household solar power' },
      { label: 'Community sessions', text: 'Led school sessions on study options after SEE, personal finance, the stock market and sanitation' },
    ] },
    { title: 'Awards and Training', entries: [
      { label: 'Awards', text: 'Ideathon Winner, Apex Code & Combat 2025. Selected participant, Annual Nepal AI School (ANAIS) 2026' },
      { label: 'Certificates and training', text: 'Intermediate Python for Data Science (DataCamp), AWS Academy Cloud Foundations (8 weeks). King’s College: SQL (8 weeks), DevOps and CI/CD (2 months), UI/UX Design in Figma (2 months), IoT Hands-on Training' },
    ] },
  ],
};
