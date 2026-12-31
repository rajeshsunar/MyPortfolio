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
  design:   { name: 'Design',      line: 'Presentations, social media graphics and campaign visuals in Canva and Figma.' },
  learning: { name: 'Teaching',    line: 'Robotics, IoT and career sessions for students in Nepal.' },
  client:   { name: 'Web and cloud', line: 'Websites, CI/CD pipelines and deployments on AWS, Azure and Vercel.' },
};

// year and links are optional. links: buttons in the project view, each with a name and a url.
// gallery is optional: the design group (see designGroups) that shows the pieces of this project.
// art: a small block picture. a = ink, b = white, c = blue, a dot is empty.
export const projects = [
  { id: 'npl-predictor', kind: 'dev', title: 'NPL match predictor', year: '2025', tools: 'Python, pandas, scikit-learn, Streamlit',
    short: 'A group project that predicts Nepal Premier League 2025 match results.',
    problem: 'The team wanted to see how far match data could go in predicting cricket results.',
    did: 'I cleaned about 25,000 rows of match data, ran chi-square tests on factors linked to winning, and made the charts.',
    result: 'The team’s logistic regression model reached about 70% accuracy and was presented in a Streamlit app.',
    links: [{ name: 'Code on GitHub', url: 'https://github.com/rajeshsunar/NPL_Predictor' }],
    art: ['..............','.aaaaaaaaaaaa.','.a..........a.','.a.......cc.a.','.a.....cc...a.','.a...cc.....a.','.a.cc.......a.','.aaaaaaaaaaaa.','..............'] },
  { id: 'baaki-ko-sanga', kind: 'client', title: 'Baaki Ko Sanga', year: '2026', tools: 'Next.js, TypeScript',
    short: 'A bookkeeping app for small shops, made by a mentorship project team.',
    problem: 'Small shops need a simple way to keep sales records, also when the owner does not read easily.',
    did: 'I wrote the problem statement, PESTEL analysis and stakeholder definitions. I also designed Nepali and English screens for sales records and PAN invoices, with voice input.',
    result: 'The team and I checked the idea through field research, did SWOT and competitor analyses, and developed marketing strategies. The app is online.',
    links: [{ name: 'Try it (login needed)', url: 'https://baakikosanga.vercel.app/dashboard' }, { name: 'Code on GitHub', url: 'https://github.com/rajeshsunar/baakikosanga' }],
    art: ['..............','.cccccccccccc.','.ccbbccbbccbb.','..a........a..','..a.bbbb.a.a..','..a......a.a..','..a.bbbb.a.a..','..a......a.a..','aaaaaaaaaaaaaa'] },
  { id: 'cerad-data', kind: 'dev', title: 'Brick startup field data', year: '2023–24', tools: 'Excel',
    short: 'Collected field data and cleaned about 10,000 records for CERAD.',
    problem: 'Researchers needed clean data on about 100 brick-making startups in western Nepal.',
    did: 'As a data enumerator I collected field data and cleaned the dataset in Excel.',
    result: 'I prepared summaries of what was working and what was not, and helped a senior researcher with business projections.',
    art: ['..............','..........cc..','..........cc..','......aa..cc..','......aa..cc..','..aa..aa..cc..','..aa..aa..cc..','..aa..aa..cc..','aaaaaaaaaaaaaa'] },
  { id: 'trading-simulator', kind: 'dev', title: 'Portfolio and auto-trading simulator', tools: 'Python, Marketstack API',
    short: 'A rule-based system that screens US stocks and simulates trades.',
    problem: 'A course project about matching a stock portfolio to how much risk a client can take.',
    did: 'Built a rule-based system in Python that screens US stocks and recommends a portfolio by client risk profile.',
    result: 'It simulates buy and sell orders at target prices.',
    links: [{ name: 'Code on GitHub', url: 'https://github.com/rajeshsunar/Portfolio-Management-and-Auto-Trading-Simulator' }],
    art: ['............c.','............c.','.........c.ccc','...c.....c.ccc','...c....ccc.c.','.a.ccc..ccc.c.','aaaccc.a.c....','aaa.c.aaa.....','.a....aaa.....'] },
  { id: 'student-system', kind: 'client', title: 'Student management system', year: '2025', tools: 'Python, FastAPI',
    short: 'An API for keeping student records, built with FastAPI.',
    problem: 'I wanted to learn how a real backend handles records end to end.',
    did: 'I built REST endpoints in FastAPI to add, update, find and remove student records.',
    result: 'The code is on my GitHub as Student-Management-System-Using-Python-FastAPI.',
    art: ['..aaaaaaaaaa..','..abbbbbabba..','..aaaaaaaaaa..','..abbbaaabba..','..aaaaaaaaaa..','cccccccccccccc','..abbbbbabba..','..aaaaaaaaaa..','..a.aa.aa.aa..'] },
  { id: 'cicd-cloud', kind: 'client', title: 'CI/CD and cloud deployments', year: '2026', tools: 'AWS, Azure, Azure DevOps, GitHub Actions, Jenkins, Terraform, Docker, Linux',
    short: 'Servers, private networks and pipelines on AWS and Azure.',
    problem: 'I wanted deployments that happen the same way every time, without manual steps.',
    did: 'I deployed a static site on S3 and a full application on EC2, and built a VPC with public and private subnets. I worked with pipelines in Jenkins and Azure DevOps, used Terraform for Azure resources and ran Docker containers locally.',
    result: 'I set up automated deployments to Azure and Vercel, and a CloudWatch alarm for CPU above 80% that I tested by putting the server under load. The work is on my GitHub as CICD-Project and S3-bucket.',
    art: ['......cc......','.....cccc.....','..bbbbbbbbbb..','.bbbbbbbbbbbb.','bbbbbbbbbbbbbb','......aa......','..aa..aa..aa..','..aaaaaaaaaa..','..............'] },
  { id: 'samaanta-web', kind: 'client', title: 'Samaanta Foundation website', tools: 'WordPress, Divi',
    short: 'I managed the foundation’s WordPress website for two years.',
    problem: 'A nonprofit needs its site current, fast and easy to read for donors and students.',
    did: 'I managed the WordPress site and improved its pages with Divi Builder.',
    result: 'I looked after the site for two years as part of the foundation’s digital team.',
    art: ['......cc......','......cc......','....bbbbbb....','..bbbbbbbbbb..','..babbabbabb..','..aaaaaaaaaa..','bbbbbbbbbbbbbb','babbabbabbabbb','aaaaaaaaaaaaaa'] },
  { id: 'samaanta-digital', kind: 'design', title: 'Samaanta digital team', year: '2024–now', tools: 'Canva, Figma', gallery: 'one-more-fellow',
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
  { id: 'ole-robotics', kind: 'learning', title: 'Robotics fellowship', year: '2025–26', tools: 'Artec/Studuino kits, block-based coding, sensors',
    short: 'Robotics and IoT training in government schools in Lalitpur.',
    problem: 'Students and teachers in government schools rarely get hands-on time with robotics.',
    did: 'As an OLE Nepal fellow I trained students and teachers, and ran hands-on workshops for learners with little or no technical background.',
    result: 'I also helped organise the Yala Mayor’s Cup, an inter-school robotics challenge: challenge ideas, robotics kits, logistics and communication with schools.',
    art: ['.....aaaa.....','....a....a....','..aaaaaaaaaa..','..abbaaaabba..','..abcbaabcba..','..aaaaaaaaaa..','..aa.aaaa.aa..','.....a..a.....','....aa..aa....'] },
];

// Graphic design work, shown on the home page and in design.html. The groups appear in this order; a group without pieces stays hidden.
export const designGroups = {
  'one-more-fellow': { name: 'One More Fellow', line: 'Graphics for Samaanta Foundation’s campaign to fund one more student fellow.' },
  maakre:            { name: 'Maakre Transport', line: 'Posts for a real client, a transport company in Australia, made as a graphic design assignment.' },
  infographics:      { name: 'Infographics', line: 'Maps and data made easy to read.' },
  social:            { name: 'Social media', line: 'Posts and a reel for Samaanta Foundation.' },
  presentations:     { name: 'Presentations', line: 'Slides for sessions and talks.' },
  print:             { name: 'Print', line: 'Posters, flyers, standees and stickers.' },
};
// While this list is empty, the home page section and its menu link stay hidden. One piece looks like this:
// { id: 'short-name-for-the-link', group: 'print', title: 'Title', year: '2026', tools: 'Canva', pick: true,
//   text: 'What it was for.', role: 'What you did, and who else worked on it.',
//   images: [{ name: 'file-name', size: [1080, 1350], alt: 'What the picture shows' }] },
// pick: true puts it on the home page (up to 6). year and role are optional. A deck lists several images, the cover first.
// For a video, add video: 'file.mp4' to its image and put the file in img/design/. The image is then the cover.
// Every image needs two files: img/design/file-name.webp (large, size is its width and height) and img/design/file-name-s.webp (small, 800px on the long side).
// An id must be different from the group names above.
export const designs = [
  { id: 'hike-for-education', group: 'one-more-fellow', title: 'Hike for Education poster', tools: 'Canva', pick: true,
    text: 'A poster for Samaanta Foundation’s fundraising hike to Champadevi, with the two routes, the date and a code to book a seat.',
    role: 'I designed it on my own.',
    images: [{ name: 'hike-for-education', size: [1080, 1440], alt: 'Poster titled Hike for Education, with a booking code, a route map from Bhundol and Hattiban to Champadevi, and the date 27th Dec' }] },
  { id: 'hike-stickers', group: 'one-more-fellow', title: 'Hike stickers', tools: 'Canva', pick: true,
    text: 'A sheet of stickers for the One More Fellow 2026 hike.',
    role: 'I designed it on my own.',
    images: [{ name: 'hike-stickers', size: [1383, 1600], alt: 'Nine stickers with hiking boots, mountains and footprints, and lines such as Forward and Upward, Be the Change, and Hiking > Scrolling' }] },
  { id: 'one-more-fellow-banner', group: 'one-more-fellow', title: 'One More Fellow banner', tools: 'Canva',
    text: 'A banner asking people to support the One More Fellow 2026 fundraising campaign, with a code for more details.',
    role: 'I designed it on my own.',
    images: [{ name: 'one-more-fellow-banner', size: [1600, 1131], alt: 'Banner with a smiling student in a red Samaanta Foundation shirt and the words One More Fellow 2026, Fundraising Campaign 2025' }] },
  { id: 'maakre-keeps-you-moving', group: 'maakre', title: 'Keeps you moving', tools: 'Canva', pick: true,
    text: 'A post about delivery from the warehouse to the customer’s door.',
    role: 'I designed it on my own.',
    images: [{ name: 'maakre-keeps-you-moving', size: [1080, 1380], alt: 'A red Maakre Transport truck seen from above on a diagonal green road, with the words Keeps you moving' }] },
  { id: 'maakre-freight-tracking', group: 'maakre', title: 'Where’s your freight?', tools: 'Canva', pick: true,
    text: 'A post about following a delivery to the minute.',
    role: 'I designed it on my own.',
    images: [{ name: 'maakre-freight-tracking', size: [1080, 1380], alt: 'A truck inside a phone screen under a road map of Australia, with the words Where’s your freight right now? We can tell you down to the minute' }] },
  { id: 'maakre-ten-years', group: 'maakre', title: '10+ years of experience', tools: 'Canva', pick: true,
    text: 'A post that introduces the company in three numbers.',
    role: 'I designed it on my own.',
    images: [{ name: 'maakre-ten-years', size: [1080, 1380], alt: 'A Maakre Transport truck under a blue evening sky, with the words 10+ years of experience, 80+ vehicles and 3+ warehouse' }] },
  { id: 'nepal-transport-map', group: 'infographics', title: 'Transport corridors in Nepal', tools: 'Figma', pick: true,
    text: 'A map of how medicinal and aromatic plants travel from the districts to trade hubs, border points and international markets.',
    role: 'I designed it on my own.',
    images: [{ name: 'nepal-transport-map', size: [842, 594], alt: 'Map of Nepal with collection districts, provincial hubs, trade hubs and border points joined by road and air routes' }] },
  { id: 'nepal-standards', group: 'infographics', title: 'International standards in Nepal', tools: 'Figma',
    text: 'One page on why Nepal’s medicinal and aromatic plant sector struggles to meet international standards, and what would help.',
    role: 'I designed it on my own.',
    images: [{ name: 'nepal-standards', size: [594, 842], alt: 'Infographic with six gaps and challenges, each with an icon, and a chain of six ways to improve' }] },
  { id: 'cohort-15-reel', group: 'social', title: '15th cohort reel', tools: 'Canva',
    text: 'A one-minute animated map that introduces the new Samaanta fellows, province by province.',
    role: 'I designed it on my own.',
    images: [{ name: 'cohort-15-reel', size: [1080, 1350], video: 'cohort-15-reel.mp4', alt: 'Animated map of Nepal with the words Samaanta Foundation welcomes its 15th Cohort' }] },
  { id: 'journey-from-humla', group: 'social', title: 'Journey from Humla to AUW', tools: 'Canva',
    text: 'A post that introduces Sonam Tsokid Lama’s story about moving from Humla to study at Asian University for Women.',
    role: 'I designed it on my own.',
    images: [{ name: 'journey-from-humla', size: [1080, 1080], alt: 'Post with a smiling student holding a camera, titled Journey From Humla to AUW, Sonam Tsokid Lama' }] },
];

// Short list for About, taken from the CV. The name on the left is what visitors see.
export const skills = {
  'Programming and data': ['Python', 'pandas', 'scikit-learn', 'SQL', 'JavaScript', 'TypeScript', 'Excel', 'Power BI', 'Jupyter'],
  'Web and cloud': ['Next.js', 'WordPress', 'FastAPI', 'AWS', 'Azure', 'Terraform', 'Docker', 'Jenkins', 'GitHub Actions', 'Linux'],
  'Quality assurance': ['Manual testing', 'Test cases', 'API testing with Postman'],
  'Design': ['Canva', 'Figma', 'Social media graphics', 'Presentations', 'Print materials'],
};
// Shown as one more line in About. While the list is empty, the line stays hidden. Example: ['First hobby', 'Second hobby']
export const hobbies = [];

export const timeline = [
  { year: '2023', title: 'BSc Computer Science, King’s College', text: 'Data science concentration, on a full tuition scholarship.' },
  { year: '2023–24', title: 'Data Enumerator, CERAD', text: 'Nov 2023 – Jan 2024. About 100 brick-making startups, about 10,000 records cleaned in Excel.' },
  { year: '2024', title: 'Digital Team Lead, Samaanta Foundation', text: 'On the team since Jan 2023, lead since Sep 2024. A team of 12 fellows.' },
  { year: '2025–26', title: 'Robotics Fellow, OLE Nepal', text: 'Nov 2025 – Feb 2026, government schools in Lalitpur. Also won the Apex Code & Combat 2025 ideathon.' },
  { year: '2026', title: 'Cloud, AI and a bookkeeping app', text: 'AWS and Azure deployments, selected for the ANAIS AI school, and Baaki Ko Sanga.' },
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
      { title: 'Nepal Mega College', when: '2021 – 2023', sub: '+2 Science. Studied as a Samaanta Foundation Fellow' },
      { title: 'Shree Bhotang Devi Secondary School, Sindhupalchok', when: '2010 – 2021', sub: 'Secondary Education (SEE)' },
    ] },
    { title: 'Experience', entries: [
      { title: 'Samaanta Foundation', when: 'Jan 2023 – Present', sub: 'Digital Team Lead (since Sep 2024), previously Digital Team Member', points: [
        'Lead a team of 12 fellows (writers, designers and video/photo editors) who run the foundation’s social media; plan content and delegate work',
        'Take each post from first draft to board member approval, and act as the link between staff and the digital team',
        'Design campaign graphics in Canva and Figma, including the One More Fellow donation campaign',
        'Managed the foundation’s WordPress website for two years, improving pages with Divi Builder'] },
      { title: 'Open Learning Exchange (OLE) Nepal', when: 'Nov 2025 – Feb 2026', sub: 'Robotics Fellow', points: [
        'Trained students and teachers in robotics and IoT at government schools in Lalitpur Metropolitan City, using Artec/Studuino kits, block-based coding and sensors',
        'Ran hands-on workshops for learners with little or no technical background',
        'Helped organise the Yala Mayor’s Cup inter-school robotics challenge: challenge ideas, robotics kits, logistics and communication with schools'] },
      { title: 'CERAD', when: 'Nov 2023 – Jan 2024', sub: 'Data Enumerator', points: [
        'Collected field data on about 100 brick-making startups in Western Nepal',
        'Cleaned a dataset of about 10,000 records in Excel',
        'Prepared summaries of what was working and what was not, and helped a senior researcher with business projections'] },
    ] },
    { title: 'Projects', entries: [
      { title: 'Nepal Premier League 2025 Match Predictor', url: 'https://github.com/rajeshsunar/NPL_Predictor', sub: 'Group project. Python, pandas, scikit-learn, Streamlit', points: [
        'Cleaned about 25,000 rows of match data, ran chi-square tests on factors linked to winning, and made the charts',
        'The team’s logistic regression model reached about 70% accuracy and was presented in a Streamlit app'] },
      { title: 'Portfolio Management and Auto-Trading Simulator', url: 'https://github.com/rajeshsunar/Portfolio-Management-and-Auto-Trading-Simulator', sub: 'Course project. Python, Marketstack API', points: [
        'Rule-based system that screens US stocks, recommends a portfolio by client risk profile, and simulates buy and sell orders at target prices'] },
      { title: 'Baaki Ko Sanga, Bookkeeping App for Small Shops', url: 'https://github.com/rajeshsunar/baakikosanga', when: '2026', sub: 'Mentorship project. Next.js, TypeScript', more: { text: 'Try it', url: 'https://baakikosanga.vercel.app/dashboard' }, points: [
        'Wrote the problem statement, PESTEL analysis and stakeholder definitions',
        'Worked with the team to validate the idea through field research, carry out SWOT and competitor analyses, and develop marketing strategies',
        'Designed Nepali and English screens for sales records and PAN invoices, with voice input for owners who do not read easily'] },
      { title: 'Cloud Deployment and CI/CD', sub: 'AWS (EC2, S3, VPC, EBS, CloudWatch), Azure, Azure DevOps, GitHub Actions, Jenkins, Terraform, Docker, Linux', points: [
        'Deployed a static site on AWS S3 and a full application on EC2 with S3; set up automated deployments to Azure and Vercel',
        'Set up Ubuntu and Amazon Linux servers on EC2 with SSH key access, Apache and extra EBS storage',
        'Built a VPC with public and private subnets, using an internet gateway, a NAT gateway and route tables so private servers can get updates without being open to the internet',
        'Limited server access with security group rules for SSH and web traffic',
        'Tracked CPU, memory and web server error logs in CloudWatch, set an alarm for CPU above 80%, and tested it by putting the server under load',
        'Worked with CI/CD pipelines in Jenkins and Azure DevOps, used Terraform to set up Azure resources, and ran Docker containers locally'] },
    ] },
    { title: 'Leadership and Community', entries: [
      { title: 'Samaanta Foundation Fellow', when: '2021 – Present', points: [
        'Core member of the fundraising team that raised NPR 11 lakh in 2026 to fund one more student fellow; handled team, board and staff communication, design and event logistics',
        'Mentor junior fellows and help run hostel and fellowship activities'] },
      { title: 'Hackademia, AI Hackathon', when: 'Mar 2024 – Apr 2025', points: ['Documentation Lead on the organising committee; handled sponsor, participant and volunteer communication'] },
      { title: 'Hult Prize, King’s College', when: '2024 – 2025', points: ['Led communication and logistics on the organising committee'] },
      { title: 'Impact Week Nepal', when: '2026', points: ['Participant in a team of five; interviewed rural community members and experts for the team’s project, then built and pitched a prototype for household solar power with a shared village battery'] },
      { title: 'Community Sessions', points: ['Led school sessions on study options and scholarships after SEE, personal finance, the stock market and sanitation'] },
    ] },
    { title: 'Awards and Training', entries: [
      { label: 'Ideathon Winner', text: 'Apex Code & Combat 2025, Apex College' },
      { label: 'Selected participant', text: 'Annual Nepal AI School (ANAIS) 2026' },
      { label: 'Intermediate Python for Data Science', text: 'DataCamp' },
      { label: 'AWS Academy Cloud Foundations', text: '8 weeks' },
      { label: 'King’s College training', text: 'SQL (8 weeks, intermediate), DevOps and CI/CD (2 months), UI/UX Design in Figma (2 months), IoT Hands-on Training' },
    ] },
    { title: 'Skills', entries: [
      { label: 'Programming', text: 'Python (NumPy, pandas, Matplotlib, scikit-learn, FastAPI), SQL, C, JavaScript, TypeScript, HTML/CSS, basic C++' },
      { label: 'Data', text: 'Excel, PostgreSQL, MySQL, Power BI, Jupyter Notebook' },
      { label: 'Web, cloud and tools', text: 'Next.js, WordPress (Divi), Git/GitHub, GitHub Actions, AWS (EC2, S3, VPC, EBS, CloudWatch), Azure basics, Azure DevOps, Jenkins, Terraform, Docker basics, Linux (Ubuntu, Amazon Linux), Apache' },
      { label: 'Quality assurance', text: 'Manual testing, writing test cases, API testing with Postman; familiar with Selenium, Katalon Studio and Jenkins for CI/CD' },
      { label: 'Design', text: 'Canva, Figma, social media graphics, presentations, print materials (posters, flyers, standees, stickers)' },
      { label: 'Languages', text: 'Nepali, English, Hindi' },
    ] },
  ],
};
