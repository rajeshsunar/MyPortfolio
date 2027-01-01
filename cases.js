// The case studies, shown by case-study.html?p=the-id. The id matches a project in content.js, which also gives the title, tools and links.
// facts: short rows at the top. parts: the sections, in order. A part can hold any of these:
//   text: a paragraph, or a list of paragraphs   list: bullet points        rows: [name, text] pairs
//   table: { head: [], rows: [[]] }              steps: boxes with arrows   net: the private network drawing
//   pics: [{ img, size, alt, note }] in img/work/
//   todo: ['...'] things still missing. They show as clearly marked gaps, so nothing gets made up. Replace them with text when you have it.
export const cases = {
  'npl-predictor': {
    lead: 'Which side wins a Nepal Premier League match, judged from the toss and the first innings?',
    facts: [['Type', 'Group project'], ['My part', 'Data cleaning, chi-square tests, charts'], ['Data', '64 matches, 14,937 deliveries']],
    parts: [
      { title: 'The problem', text: 'The team wanted to see how far match data could go in predicting cricket results. The question became a yes or no one: does the side that bats first win?' },
      { title: 'The data', text: ['The raw data is public: one Cricsheet CSV file per match, for every men’s NPL match in the 2024 and 2025 seasons. That is 64 matches and 14,937 deliveries. One match without a usable result was left out of the model, so it learns from 63.'],
        list: ['Each file mixes match details and ball-by-ball rows, so a loader splits them into a match table and a delivery table.', 'The deliveries are then summed up into one row per match.'] },
      { title: 'Features and method', text: 'The model uses six numbers per match, all known by the end of the first innings. So it predicts at the innings break, not before the match.',
        list: ['The toss decision: bat or field', 'Runs in the powerplay and in the death overs', 'Wickets, boundaries and dot balls'],
        pics: [{ img: 'npl-powerplay', size: [1200, 900], alt: 'Scatter chart: innings with more powerplay runs tend to end with more total runs', note: 'More runs in the powerplay usually go with a higher total. Chart from the project.' }] },
      { title: 'Why logistic regression', text: 'The answer is a win or a loss and there are few matches, so a small model that can be read makes sense. Its weights show which way each number pulls the result. The project also uses a chi-square test, one-way ANOVA and a check for features that overlap.' },
      { title: 'Results', text: 'The team kept 20% of the matches aside for testing and looked at accuracy, a confusion matrix and the ROC curve.',
        rows: [['About 70%', 'Accuracy reached by the team’s model'], ['0.81', 'Area under the ROC curve on the test matches, where 0.5 is chance'], ['About 52%', 'Baseline: always guessing the more common result']],
        pics: [{ img: 'npl-roc', size: [1200, 900], alt: 'ROC curve of the logistic regression model, with an area under the curve of 0.81', note: 'ROC curve on the test matches. Chart from the project.' }] },
      { title: 'How far to trust it', text: 'Not too far, because the test set is only 13 matches and one match moves the score by almost 8 points. A later check of the published code with repeated cross-validation averaged about 60%. That is better than guessing, but more seasons are needed before the number means much.' },
      { title: 'Who did what', rows: [['Me', 'Cleaned the match data, ran chi-square tests on factors linked to winning, and made the charts'], ['The team', 'Trained the logistic regression model and presented it in a Streamlit app']] },
    ] },

  'sajilo-bank': {
    lead: 'Planning the test automation and CI/CD for a hypothetical mobile banking app, as the lead of a five-person team.',
    facts: [['Type', 'Team project, hypothetical app'], ['My role', 'Team lead'], ['Team', 'Five people'], ['Stage', 'Planning. No tests were executed']],
    parts: [
      { title: 'The app', text: ['Sajilo Bank is a hypothetical mobile banking app for commercial and development banks in Nepal, which work under the rules of Nepal Rastra Bank (NRB). It was described for this project and was not built.', 'The idea: bring everyday banking to people’s phones, also in hilly and mountain regions where a branch is far away. Payments are in Nepali rupees, through NEPALPAY and ConnectIPS.'] },
      { title: 'Who it is for', text: 'Bank customers in Nepal aged 16 and above, with a phone on iOS 13 or Android 9 and newer. The app is in English and Nepali.',
        list: ['Working people in the Kathmandu Valley and other big cities', 'Students and young adults', 'Rural customers, for example in Karnali and Sudurpashchim', 'Families who receive money from relatives working abroad'] },
      { title: 'What there was to test', rows: [
        ['Accounts', 'Balances, mini statements and details of savings, current and fixed deposit accounts'],
        ['Transfers', 'Between own accounts, to other banks through ConnectIPS and NCHL, and incoming remittances'],
        ['Recharge and bills', 'NTC and Ncell top-ups, NEA electricity, internet and other bills'],
        ['History', 'Search and filter by date and category, and statements as PDF files'],
        ['QR payments', 'Scan and pay in shops with the NEPALPAY QR standard'],
        ['Security', 'Multi-factor login, fingerprint or face ID, MPIN and session controls'],
        ['Alerts', 'Push and SMS messages in English and Nepali, for payments, low balance and security events']] },
      { title: 'The problem', text: 'The team had to decide how to test all of this: what to automate, with which tools, and what to check by hand.' },
      { title: 'My role', text: 'Team lead, five-person team.', list: ['Delegated tasks across the team, with work shared on each part', 'Owned test automation and CI/CD planning'] },
      { title: 'What I planned', rows: [
        ['Automation strategy', 'What to automate, and how'],
        ['Tool choices', 'Appium, REST Assured, JMeter, Jenkins and OWASP ZAP'],
        ['Pipeline design', 'With Jenkins and GitHub Actions'],
        ['Manual or automated', 'The split between manual and automated testing']] },
      { title: 'What each tool is for', text: 'I used these tools hands-on in class.', rows: [
        ['Appium', 'Automated tests for mobile apps'],
        ['REST Assured', 'Automated tests for APIs'],
        ['JMeter', 'Load and performance tests'],
        ['OWASP ZAP', 'Security scans'],
        ['Jenkins and GitHub Actions', 'Pipelines that run the steps automatically']] },
      { title: 'Where it stands', text: 'This project ended as a plan. No tests were executed, so there are no test results or bug reports to show.' },
      { title: 'Testing work you can check', text: 'The signup automation project has a public script, test cases and a test report.', go: ['signup-automation', 'Read the signup automation case study'] },
    ] },

  'cicd-cloud': {
    lead: 'Getting a site from my computer to the internet the same way every time, and keeping the servers behind it private and watched.',
    facts: [['Type', 'Hands-on practice'], ['Cloud', 'AWS and Azure'], ['Pipelines', 'GitHub Actions, Jenkins, Azure DevOps']],
    parts: [
      { title: 'The problem', text: 'Uploading files by hand is slow, and it is easy to forget one. I wanted deployments that happen the same way every time.' },
      { title: 'The pipeline', text: 'Every push to the main branch starts this workflow. The AWS keys stay in GitHub’s secrets, never in the code.',
        steps: [['Push', 'to the main branch'], ['GitHub Actions', 'checks out the code'], ['Sign in to AWS', 'with keys from GitHub secrets'], ['Sync', 'the public folder; old files are removed'], ['Live', 'static site on S3']] },
      { title: 'The private network', text: 'I built a VPC with public and private subnets. Private servers can fetch updates through the NAT gateway, but nobody on the internet can reach them directly.', net: true,
        list: ['Route tables decide which subnet can reach the internet.', 'Security group rules limit SSH and web traffic.'] },
      { title: 'Servers and deployments', list: ['A static site on S3, and a full application on EC2 with S3', 'Ubuntu and Amazon Linux servers with SSH keys, Apache and extra EBS storage', 'Automated deployments to Azure and to Vercel', 'Pipelines in Jenkins and Azure DevOps, Azure resources set up with Terraform, and Docker containers run locally'] },
      { title: 'Watching and testing it', text: 'I tracked CPU, memory and web server error logs in CloudWatch and set an alarm for CPU above 80%. Then I put the server under load to check that the alarm really worked.' },
    ] },

  'baaki-ko-sanga': {
    lead: 'A bookkeeping app in Nepali and English, for shop owners who may not read easily.',
    facts: [['Type', 'Mentorship team project'], ['My part', 'Research and screen design'], ['Status', 'Online, sign-up needed']],
    parts: [
      { title: 'The problem', text: 'Small shops need a simple way to keep sales records, also when the owner does not read easily.' },
      { title: 'Who did what', rows: [
        ['Research, by me', 'The problem statement, PESTEL analysis and stakeholder definitions'],
        ['Research, with the team', 'Field research to check the idea, SWOT and competitor analyses, and marketing strategies'],
        ['Screen design, by me', 'Nepali and English screens for sales records and PAN invoices, with voice input'],
        ['Building it, as a team', 'The app was developed as a mentorship team project']] },
      { title: 'What the app does', list: ['Stock, sales, purchases and expenses', 'Customer credit, known as baaki', 'PAN bills as PDF files in Nepali or English', 'An assistant that understands text and voice'] },
      { title: 'How it is built', rows: [['Front end', 'Next.js and TypeScript. It can be installed on a phone'], ['Back end', 'Python with FastAPI, and a PostgreSQL database on Supabase'], ['Tests', 'About 200 automated back-end tests in the repository']] },
      { title: 'Try it', text: 'The app asks for an account, because it holds shop records. There is no shared demo login.',
        pics: [{ img: 'baaki-login', size: [1280, 800], alt: 'Sign-in page of Baaki Ko Sanga in Nepali, with a switch for English', note: 'The sign-in page, in Nepali with a switch to English.' }] },
    ] },

  'signup-automation': {
    lead: 'A script that signs up like a real user, reads the code from the email and checks every step on the way.',
    facts: [['Type', 'Own work, November 2026'], ['Tools', 'Python, Selenium, Chrome'], ['Result', '6 of 6 passed, 1 defect found']],
    parts: [
      { title: 'What was tested', text: 'The agent signup of a web app: terms, account details, an email code, agency details, professional experience, then documents and preferences.',
        pics: [{ img: 'signup-step', size: [1300, 570], alt: 'The Professional Experience step of the signup form, with a green message saying the agency details were added', note: 'A screenshot the script took after the agency step.' }] },
      { title: 'Test cases', table: { head: ['ID', 'Test case', 'Expected result', 'Status'], rows: [
        ['AT01', 'Accept the terms and continue', 'Account setup page opens', 'Pass'],
        ['AT02', 'Submit valid personal details', 'A one-time code is emailed', 'Pass'],
        ['AT03', 'Verify with the correct code', 'Agency Details opens', 'Pass'],
        ['AT04', 'Submit valid agency details', 'Professional Experience opens', 'Pass'],
        ['AT05', 'Submit valid experience details', 'Verification and Preferences opens', 'Pass'],
        ['AT06', 'Submit details with one document', 'Profile page opens', 'Pass']] } },
      { title: 'The defect', rows: [['BUG01', 'Professional Experience, Services Provided'], ['Actual', '“Test Prepration”'], ['Expected', '“Test Preparation”'], ['Severity', 'Low']] },
      { title: 'How the script stays reliable', list: ['It makes a new email, phone number and registration number for each run, so old accounts never get in the way.', 'It waits for each element to be ready before it clicks or types.', 'It reads the one-time code from Gmail. The email login comes from environment variables, not from the code.', 'It takes screenshots along the way, and one more if something fails.'] },
      { title: 'What it does not cover', text: 'All six are positive tests with valid input. Wrong codes, missing fields and invalid files are not tested yet.' },
    ] },

  'samaanta-digital': {
    title: 'Leading Samaanta’s digital team', back: ['index.html#experience', 'Back to experience'],
    lead: 'Twelve fellows, one look, and every post approved before it goes out.',
    facts: [['Role', 'Digital Team Lead since September 2024'], ['Before', 'Team member since January 2023'], ['Team', '12 fellows: writers, designers and video/photo editors']],
    parts: [
      { title: 'Background', text: 'Samaanta Foundation is a nonprofit that supports student fellows, and I am one of them. Its digital team runs the social media and helps with campaigns.' },
      { title: 'My role', list: ['Plan the content and share out the work', 'Coordinate writers, designers and video editors', 'Be the link between staff, board members and the team', 'Design campaign graphics myself, in Canva and Figma'] },
      { title: 'The challenge', text: 'Posts from many different people need to stay on theme, look like one organisation and get approved before they go out. The website also has to stay current and easy to read for donors and students.' },
      { title: 'What I did', text: 'Every post follows one path.',
        steps: [['Plan', 'the topic and who does it'], ['Write', 'first draft'], ['Design', 'graphic or video'], ['Approve', 'by a board member'], ['Publish', 'on social media']],
        list: ['Managed the WordPress website for two years and improved its pages with Divi Builder', 'Handled team, board and staff communication, design and event logistics for the 2026 fundraising campaign'] },
      { title: 'Outcomes', rows: [['NPR 11 lakh', 'Raised in 2026 by the fundraising team, where I was a core member, to fund one more student fellow'], ['One path', 'The foundation’s social media follows one look and one approval path'], ['2 years', 'Looking after the foundation’s website']] },
    ] },

  'ole-robotics': {
    title: 'Teaching robotics in government schools', back: ['index.html#experience', 'Back to experience'],
    lead: 'Four months as a Robotics Fellow with Open Learning Exchange (OLE) Nepal.',
    facts: [['Role', 'Robotics Fellow'], ['When', 'November 2025 to February 2026'], ['Where', 'Government schools in Lalitpur']],
    parts: [
      { title: 'Background', text: 'Students and teachers in government schools rarely get hands-on time with robotics.' },
      { title: 'My role', text: 'I trained both students and teachers in robotics and IoT, using Artec/Studuino kits, block-based coding and sensors.' },
      { title: 'The challenge', text: 'Most learners had little or no technical background, so the sessions had to start from zero and stay hands-on.' },
      { title: 'What I did', list: ['Ran hands-on workshops with the robotics kits', 'Helped organise the Yala Mayor’s Cup, an inter-school robotics challenge: challenge ideas, kits, logistics and communication with schools'] },
      { title: 'What it shows', text: 'Explaining technical things in plain words, and coordinating with many schools at once.' },
    ] },
};
