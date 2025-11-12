/*
 Generates CarbonFootprintTracker_Report.docx in ../Report using the docx library.
 Fill placeholders [Student Name], [Registration Number], [Degree Name], dates.
*/
const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, HeadingLevel, TextRun, AlignmentType, PageNumber, TabStopType, TabStopPosition } = require('docx');

function heading(text) {
  return new Paragraph({
    text,
    heading: HeadingLevel.HEADING_1,
    spacing: { after: 200 },
  });
}

function subheading(text) {
  return new Paragraph({
    text,
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 200, after: 100 },
  });
}

function body(text) {
  return new Paragraph({
    children: [new TextRun(text)],
    spacing: { after: 120 },
  });
}

async function main() {
  const reportDir = path.resolve(__dirname, '../Report');
  if (!fs.existsSync(reportDir)) fs.mkdirSync(reportDir, { recursive: true });

  const coverTitle = new Paragraph({
    children: [
      new TextRun({ text: 'Carbon Footprint Tracker – A Full‑Stack Web Application', bold: true, size: 28 }),
    ],
    alignment: AlignmentType.CENTER,
    spacing: { after: 300 },
  });

  const coverLines = [
    'A training report',
    'Submitted in partial fulfillment of the requirements for the award of degree of',
    '[Degree Name] ([Specialization])',
    'Submitted to',
    'LOVELY PROFESSIONAL UNIVERSITY, PHAGWARA, PUNJAB',
    'From [MM/DD/YY] to [MM/DD/YY]',
    'SUBMITTED BY',
    'Name of student: [Student Name]',
    'Registration Number: [Registration Number]',
  ].map((t) => new Paragraph({ text: t, alignment: AlignmentType.CENTER, spacing: { after: 120 } }));

  const declaration = [
    heading('Declaration by Student'),
    body('To whom so ever it may concern'),
    body('I, [Student Name], [Registration Number], hereby declare that the work done by me on “Carbon Footprint Tracker – A Full‑Stack Web Application” from [Month, Year] to [Month, Year], is a record of original work for the partial fulfillment of the requirements for the award of the degree, [Degree Name].'),
    body('[Student Name] ([Registration Number])'),
    body('Signature: __________________    Dated: [DD/MM/YYYY]'),
  ];

  const intro = [
    heading('Chapter-1: Introduction of the Project Undertaken'),
    subheading('Objectives of the Work Undertaken'),
    body('Build a responsive web application to log daily activities and estimate CO₂ emissions; provide insights and a leaderboard; implement secure authentication; deploy a scalable stack.'),
    subheading('Scope of the Work'),
    body('Frontend: React + Vite + Tailwind CSS. Backend: Node.js + Express + JWT + bcryptjs. Database: MongoDB Atlas with users and activities. DevOps: dotenv, nodemon, CORS.'),
    subheading('Importance and Applicability'),
    body('Enables individuals to quantify and reduce their environmental impact; applicable to education and community programs.'),
    subheading('Role and Profile'),
    body('Full-Stack Developer Intern: Responsible for end-to-end development including frontend UI/UX design, backend API development, database design and implementation, authentication system, and deployment configuration.'),
    subheading('Work Plan and Implementation'),
    body('Phases: requirements, authentication, activity logging and carbon calculation, summary and leaderboard, testing and documentation.'),
  ];

  const implementation = [
    heading('Chapter-2: Implementation Details'),
    subheading('Frontend'),
    body('React with Vite and Tailwind CSS; routing via react-router-dom; responsive UI, loading and error states.'),
    subheading('Backend'),
    body('Express APIs with JWT-protected routes; activities endpoint computes carbonValue before saving; summary returns totals and recentActivities.'),
    subheading('Database Design'),
    body('Users and Activities collections; one-to-many relation; indexes for query efficiency.'),
    subheading('Carbon Computation Logic'),
    body('Transport: amount×0.21; Electricity: amount×0.5; Food: amount×2.5 (kg CO₂).'),
  ];

  const testing = [
    heading('Chapter-3: Testing, Results and UI'),
    body('Validated register/login, activity creation, summary retrieval, and leaderboard sorting by lowest total. Screens captured for dashboard and leaderboard.'),
  ];

  const conclusion = [
    heading('Final Chapter: Conclusion and Future Perspective'),
    body('A production-style full‑stack app was delivered with secure auth, activity logging, summaries, and leaderboard.'),
    body('Future scope: region-specific emission factors, PWA/mobile app, social features, admin analytics.'),
  ];

  const references = [
    heading('References'),
    body('React Documentation. https://react.dev (Accessed on [DD Mon YYYY])'),
    body('Vite Documentation. https://vitejs.dev (Accessed on [DD Mon YYYY])'),
    body('Tailwind CSS. https://tailwindcss.com (Accessed on [DD Mon YYYY])'),
    body('Express.js. https://expressjs.com (Accessed on [DD Mon YYYY])'),
    body('MongoDB Docs. https://www.mongodb.com/docs (Accessed on [DD Mon YYYY])'),
    body('Mongoose Docs. https://mongoosejs.com (Accessed on [DD Mon YYYY])'),
  ];

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: { top: 1440, right: 720, bottom: 1440, left: 3600 }, // 1" top/right/bottom, 2.5" left (in twips)
          },
        },
        footers: {
          default: {
            children: [
              new Paragraph({
                children: [new TextRun({ children: [''], size: 16 }), new TextRun({ children: [PageNumber.CURRENT] })],
                alignment: AlignmentType.CENTER,
              }),
            ],
          },
        },
        children: [coverTitle, ...coverLines, new Paragraph({ text: '' }), ...declaration, ...intro, ...implementation, ...testing, ...conclusion, ...references],
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  const outPath = path.join(reportDir, 'CarbonFootprintTracker_Report.docx');
  fs.writeFileSync(outPath, buffer);
  console.log('Report generated at:', outPath);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});


