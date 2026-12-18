const projects={
  'tenez-billing-system':{
    title:'Tenez Billing System',meta:'Tenez Academy · Operations · Workflow design · Product build · 2026',subtitle:'An internal billing system for a monthly prepaid academy',summary:'I built a functional system to replace manual reconciliation of lessons, attendance, credits, adjustments, invoices, and payments.',tags:['Operations','Workflow design','Product build','Codex'],
    sections:[
      {heading:'The problem',paragraphs:['Scheduled lessons do not always match billable lessons. Attendance, cancellations, rain interruptions, credits, lesson formats, and prior adjustments all affect an invoice. Preparing each month’s bills meant reconciling schedules, attendance, credits, and payment history by hand.']},
      {heading:'My role',paragraphs:['I defined the problem, mapped the workflow and business rules, set the MVP scope, and tested the system against real operating scenarios. I built the application with Codex as an AI-assisted development tool.']},
      {heading:'Product workflow',bullets:['Scheduled lessons → attendance and outcomes','Reconciliation → credits and adjustments','Invoice generation → payment tracking']},
      {heading:'What I built',bullets:['Lesson and attendance reconciliation','Credit calculations and invoice adjustments','PDF invoice generation','Payment tracking and outstanding invoice visibility']},
      {heading:'Product decisions',bullets:['Keep schedules separate from billable outcomes.','Make exceptions traceable for administrators.','Automate repetitive reconciliation while keeping human oversight for unusual cases.','Focus the MVP on billing rather than a full academy-management platform.']},
      {heading:'Building with AI',paragraphs:['I used Codex to implement requirements, debug issues, test business rules, and refine the product. The hardest work was defining how the system should handle real situations that did not fit a simple billing formula.']},
      {heading:'What I learned',paragraphs:['Automating operations starts with uncovering unwritten rules and deciding which steps can be automated without losing human oversight.']}
    ]
  },
  'surfaced':{
    title:'Surfaced',meta:'Product strategy · Product build · Next.js · TypeScript · 2026',subtitle:'SEO & GEO audit platform · Built and deployed in 3 days',summary:'Surfaced helps small businesses understand their website visibility and turn audit findings into prioritized, practical improvements.',tags:['Product strategy','Product build','Next.js','TypeScript'],
    sections:[
      {heading:'The product',paragraphs:['Surfaced combines website analysis, prioritized recommendations, and AI-assisted fixes. It is designed for business owners and marketing generalists who manage their own websites without a dedicated SEO team.']},
      {heading:'The problem',paragraphs:['Small businesses can access plenty of SEO data, but interpreting technical reports and deciding what to do next is difficult. Managing SEO for Tenez Academy and freelance clients showed me the gap between finding issues and making practical improvements.']},
      {heading:'Key features',bullets:['Website audits based on crawl data','Prioritized recommendations to show what to address first','AI-assisted title tags, meta descriptions, and schema markup','GEO analysis for visibility in AI-powered search']},
      {heading:'Product decisions',bullets:['Use rule-based scoring from actual crawl data rather than fluctuating AI estimates.','Make implementation-ready fixes central to the product.','Use parallel crawling to work within Vercel Hobby execution limits.','Defer monitoring, rank tracking, and competitive intelligence until the core audit is validated.']},
      {heading:'Building with AI',paragraphs:['I built and deployed Surfaced in three days using Next.js, TypeScript, and Claude-assisted development. I owned product direction, technical decisions, feature prioritization, and implementation.']},
      {heading:'Current status',paragraphs:['Functional product deployed. Early user and agency feedback received. Not yet monetised.']},
      {heading:'What I’d do differently',paragraphs:['I would test willingness to pay earlier by finding a small group of business owners, observing which recommendations they use, and learning what they would pay for before building more features.']},
      {heading:'View the live product',paragraphs:['Explore Surfaced.'],link:{text:'Open Surfaced ↗',href:'https://surfaced-nu.vercel.app'}}
    ]
  },
  'loan-review-app':{
    title:'Loan Review App',meta:'Product thinking · Workflow design · AI-assisted development',subtitle:'A three-pillar credit quality assessment tool',summary:'A prototype that helps auditors organize borrower documents and record credit assessments under Indonesia’s POJK No. 40/POJK.03/2019.',tags:['Financial services','Workflow design','AI-assisted development'],
    sections:[
      {heading:'The problem',paragraphs:['Loan reviews can involve many documents: financial statements, loan agreements, repayment records, and restructuring histories. Finding and cross-checking information across them takes substantial manual effort before auditors can complete the assessment.']},
      {heading:'Assessment framework',paragraphs:['The application structures the review around the regulation’s three factors. It supports documentation and workflow, but does not independently calculate or determine collectibility.'],bullets:['Business Prospects (Prospek Usaha)','Debtor Performance (Kinerja Debitur)','Payment Capacity (Kemampuan Membayar)']},
      {heading:'Key features',bullets:['Organize borrower documents by category and review procedure.','Record analysis, findings, and supporting evidence across the three pillars.','Track review status, submissions, and comments.','Export assessment working papers to Excel.']},
      {heading:'Product decisions',bullets:['Preserve auditor judgment instead of automatically determining credit quality.','Follow the three-pillar regulatory framework.','Keep Excel export compatible with existing audit workflows.','Focus on borrower assessment rather than building a full document management system.']},
      {heading:'Building with AI',paragraphs:['I translated my audit experience into requirements and workflow logic, then used Claude and Codex to build and refine a functional prototype. The main challenge was turning audit requirements into clear application behavior.']},
      {heading:'Current status',paragraphs:['Functional prototype demonstrated with fictional data. Development discontinued; the app was not deployed in a real audit environment. Further development would require validating the opportunity with auditors across different institutions and reassessing the changing regulatory context.']},
      {heading:'Key takeaway',paragraphs:['The project taught me to turn firsthand experience into product requirements and reinforced the need to validate whether a problem is still relevant and worth solving.']}
    ]
  },
  'cryptoquest':{
    title:'CryptoQuest',meta:'Personal project · Self-directed learning · Product design · 2026',subtitle:'An interactive crypto learning platform',summary:'I created CryptoQuest to understand cryptocurrency and Web3 through a structured learning journey rather than fragmented articles and videos.',tags:['Product design','Learning systems','Self-directed learning'],
    sections:[
      {heading:'Why I started',paragraphs:['I wanted to understand how blockchain, Bitcoin, Ethereum, smart contracts, and DeFi fit together. The resources I found were fragmented, often assumed prior knowledge, and did not always explain why a concept mattered.']},
      {heading:'Learning approach',bullets:['Start each chapter with a familiar problem before introducing technical terms.','Use simulations and activities so learners can explore how concepts work.','Build progressively from foundational ideas to more advanced topics.','Keep the focus on education, with no investment advice or price speculation.']},
      {heading:'Scope decisions',paragraphs:['I left out community features because they did not support the core structured-learning goal. I also deferred a placement test until the learning progression could be tested.']},
      {heading:'What I learned',paragraphs:['CryptoQuest was built for my own learning. I did not run formal interviews or usability tests, so its structure reflects my preferences rather than validated beginner needs.']},
      {heading:'What I’d do next',paragraphs:['I would test a few chapters with beginners, observe where they struggle, and refine the learning sequence from what they do and ask.']},
      {heading:'Looking back',paragraphs:['The project grew from learning about crypto into thinking about learning progression, content structure, product scope, and prioritization. I was learning how to build an educational product as well as how crypto works.']}
    ]
  }
};

const experiences={
  'ernst-young':{
    title:'Operating Within High-Regulation Financial Environments',meta:'Ernst & Young Indonesia · 2018 — 2022',subtitle:'Assurance Associate',summary:'Audit work across financial institutions, where accurate verification and regulatory compliance supported reliable reporting.',tags:['Financial services audit','Regulatory implementation','Operational verification'],
    sections:[
      {heading:'Context',paragraphs:['Worked across banking and financial services, where operational accuracy, structured verification, and regulatory compliance directly affected financial reporting.']},
      {heading:'Environment',paragraphs:['The work involved large financial datasets, detailed verification, and coordination across teams and stakeholders in highly regulated settings.']},
      {heading:'Focus areas',bullets:['Financial services audit','Regulatory implementation','Operational verification','Stakeholder coordination','Structured reporting']},
      {heading:'Takeaways',paragraphs:['The experience strengthened my analytical thinking, attention to detail, structured communication, and ability to work in complex environments.']}
    ]
  },
  'tenez-academy':{
    title:'Scaling Operations Across Multiple Venues',meta:'Tenez Academy Singapore · 2022 — Present',subtitle:'Growth Marketing Manager',summary:'Supported growth and day-to-day operations as student demand and scheduling complexity increased across Singapore venues.',tags:['Operations','Growth & acquisition','Workflow design'],
    sections:[
      {heading:'Context',paragraphs:['Tenez grew across multiple venues, bringing more students, scheduling complexity, and coordination across coaches, courts, and customers.']},
      {heading:'What changed',paragraphs:['Large group classes limited student progress, parent satisfaction, and scalability. The academy shifted toward private and smaller-group formats, improving customer experience and operational efficiency.'],subsections:[{title:'+44.1%',text:'Revenue growth.'},{title:'↑',text:'Customer satisfaction & scalability.'}]},
      {heading:'Growth & acquisition',paragraphs:['I refocused acquisition on conversion. The website and SEO strategy were rebuilt around search, while lower-converting channels were deprioritized.'],subsections:[{title:'+75%',text:'Year-on-year sign-up growth.'},{title:'Top 10',text:'Google ranking for primary keywords.'}]},
      {heading:'Operations',paragraphs:['Coordinated schedules, venue partnerships, coach allocation, logistics, and customer communication across Singapore locations.']},
      {heading:'Takeaways',paragraphs:['The role deepened my interest in operational systems, workflow coordination, and how structured execution supports growth.']}
    ]
  },
  'prudential':{
    title:'Building Client Trust Through Financial Advisory',meta:'Prudential Indonesia · 2016 — 2018',subtitle:'Financial Advisor',summary:'Client-facing financial planning and insurance advisory focused on understanding individual needs and building trusted relationships.',tags:['Financial advisory','Client communication','Business development'],
    sections:[
      {heading:'Context',paragraphs:['Worked directly with clients on financial planning, relationship management, and understanding individual financial needs.']},
      {heading:'Client communication',paragraphs:['Built trust, explained financial concepts clearly, and adapted recommendations to each client’s situation and priorities.']},
      {heading:'Business development',paragraphs:['Developed a consultative approach to client acquisition and long-term engagement.']},
      {heading:'Results',subsections:[{title:'30',text:'New clients in one month.'},{title:'+67%',text:'Monthly sales increase.'}]},
      {heading:'Takeaways',paragraphs:['The experience strengthened my communication skills, client understanding, ownership mindset, and ability to operate within target-driven environments.']}
    ]
  }
};

function make(tag,className,text){const element=document.createElement(tag);if(className)element.className=className;if(text!==undefined)element.textContent=text;return element}
function addParagraphs(parent,paragraphs=[]){paragraphs.forEach(text=>parent.append(make('p','',text)))}
function renderDetail(){
  const type=document.body.dataset.page;
  const key=new URLSearchParams(location.search).get('id');
  const data=(type==='project'?projects:experiences)[key];
  const root=document.getElementById('detail-root');
  if(!data){document.title='Page not found — Ni Putu Vidya';const notice=make('section','detail-hero');notice.append(make('div','detail-meta','PORTFOLIO / PAGE NOT FOUND'),make('h1','', 'This page is not here.'),make('p','detail-subtitle','Choose a project or experience from the portfolio to read its full story.'));root.append(notice);return}
  document.title=`${data.title} — Ni Putu Vidya`;
  const hero=make('header','detail-hero');
  hero.append(make('div','detail-meta',data.meta),make('h1','',data.title),make('p','detail-subtitle',data.subtitle));
  const summary=make('div','detail-summary');const summaryCopy=make('div');addParagraphs(summaryCopy,[data.summary]);
  const tags=make('div','detail-tags');data.tags.forEach(item=>tags.append(make('span','detail-tag',item)));summaryCopy.append(tags);summary.append(summaryCopy,make('span','detail-index',`${type==='project'?'PROJECT':'EXPERIENCE'} / ${String(Object.keys(type==='project'?projects:experiences).indexOf(key)+1).padStart(2,'0')}`));hero.append(summary);root.append(hero);
  const sectionNav=make('nav','detail-toc');sectionNav.setAttribute('aria-label','On this page');
  data.sections.forEach((section,index)=>{const link=make('a','',section.heading);link.href=`#detail-section-${index+1}`;link.addEventListener('click',()=>{const target=document.getElementById(`detail-section-${index+1}`);if(target)target.open=true});sectionNav.append(link)});
  root.append(sectionNav);
  const content=make('div','detail-content');const rail=make('aside','detail-rail');rail.append(make('span','detail-meta',type==='project'?'CASE STUDY':'ROLE NOTES'),make('span','detail-meta',data.meta));
  const sections=make('div','detail-sections');
  data.sections.forEach((section,index)=>{
    const row=make('details','detail-section detail-accordion');row.id=`detail-section-${index+1}`;if(index===0)row.open=true;
    const heading=make('summary','detail-section-heading');heading.append(make('h2','',section.heading),make('span','detail-toggle','+'));row.append(heading);
    const body=make('div','detail-section-body');addParagraphs(body,section.paragraphs);
    if(section.bullets){const list=make('ul');section.bullets.forEach(item=>list.append(make('li','',item)));body.append(list)}
    if(section.subsections){section.subsections.forEach(item=>{body.append(make('h3','detail-meta',item.title),make('p','',item.text))})}
    if(section.link){const link=make('a','detail-meta',section.link.text);link.href=section.link.href;link.target='_blank';link.rel='noreferrer';body.append(link)}
    row.append(body);sections.append(row)
  });content.append(rail,sections);root.append(content);
  const footer=make('footer','detail-bottom');footer.append(make('h2','', 'Have a good problem?'));const contact=make('a','', 'Get in touch ↗');contact.href='mailto:niputuvidyaD@gmail.com';const foot=make('div','detail-foot');foot.append(make('span','', 'NI PUTU VIDYA © 2026'),make('span','', 'Business / Systems / Product'),make('span','', 'Based in Indonesia & Singapore'));footer.append(contact,foot);root.append(footer)
}
renderDetail();
