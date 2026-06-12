// RIBO Equivalency Exam study content
// Covers: RIB Act, Ontario Regulations 989/990/991, By-Laws No. 1, 2, 3
// Sourced from ribo.com and ontario.ca public legislation.

const FLASHCARDS = [
  { cat: "Basics", front: "What does RIBO stand for?", back: "Registered Insurance Brokers of Ontario — the self-regulatory body that licenses and regulates general (P&C) insurance brokers in Ontario." },
  { cat: "Basics", front: "What is the governing legislation behind RIBO?", back: "The Registered Insurance Brokers Act (the RIB Act). It establishes RIBO and the rules all licensees must follow." },
  { cat: "Basics", front: "Which regulations and by-laws must all RIBO licensees comply with?", back: "The RIB Act, Ontario Regulations 989, 990, and 991, and By-Laws No. 1, No. 2, and No. 3." },
  { cat: "Basics", front: "What type of insurance does RIBO regulate?", back: "General insurance — property and casualty (P&C). It does not regulate life or accident & sickness agents." },
  { cat: "Licensing", front: "Is RIBO registration a legal requirement to act as a general broker in Ontario?", back: "Yes. Under the RIB Act, all general insurance brokers in Ontario must be registered and licensed by RIBO." },
  { cat: "Licensing", front: "What are the three individual licence levels?", back: "Level 1 (entry-level, supervised), Level 2 (advanced technical/commercial, still supervised), and Level 3 (qualified to be Principal Broker, Deputy PB, or Supervising Broker)." },
  { cat: "Licensing", front: "Under which regulation/section must individuals pass the exam to qualify for registration?", back: "Ontario Regulation 991, Section 5." },
  { cat: "Licensing", front: "Three core registration requirements for an individual under Reg 991 s.5?", back: "Pass the corresponding exam (or equivalent), satisfy the 'only business or employment' (sole occupation) requirement, and be employed by a RIBO-registered (sponsoring) brokerage." },
  { cat: "Licensing", front: "Is employment required to take the exam?", back: "No. Employment is required for registration/licensing, but not to sit the exam." },
  { cat: "Licensing", front: "What is the 'sole occupation' requirement?", back: "An individual licensee's only business or employment must generally be as an insurance broker; secondary occupations require an exemption (see RIBO Guidance 005 / Secondary Business Exemption)." },
  { cat: "Principal Broker", front: "What is a Principal Broker (PB)?", back: "The Level 3 unrestricted licensee responsible for managing the firm, overseeing employees, and ensuring the brokerage complies with the RIB Act, Regulations, and By-Laws. Sometimes called the Designated Individual (DI)." },
  { cat: "Principal Broker", front: "Must a brokerage appoint a Principal Broker?", back: "Yes. Under Regulation 991, every firm must appoint a PB who meets ongoing regulatory criteria." },
  { cat: "Principal Broker", front: "What corporate role must a PB hold?", back: "The PB must be an officer or director of the corporation (or a partner / sole proprietor, as appropriate)." },
  { cat: "Principal Broker", front: "Can a PB delegate their duties?", back: "A PB may appoint one or more Deputy Principal Brokers to act in their place; Deputy PBs must meet the same eligibility requirements as the PB." },
  { cat: "Firm", front: "What must a business do before selling general insurance in Ontario?", back: "Register as an active firm licensee — and have that registration approved — before conducting any insurance business. Applies to sole proprietorships, partnerships, and corporations." },
  { cat: "Firm", front: "What place-of-business requirement applies to a firm?", back: "The firm must have an Ontario-based place of business and/or an attorney for service in Ontario." },
  { cat: "Firm", front: "What is required to deal in auto insurance under the Compulsory Automobile Insurance Act?", back: "The firm must be assigned a Facility Servicing Carrier by the Facility Association, and submit two letters of intent from insurers with the registration application." },
  { cat: "Conduct", front: "What two insurance protections must every registered broker carry?", back: "Be bonded and be covered by an Errors & Omissions (E&O) insurance policy." },
  { cat: "Conduct", front: "What governs broker behaviour with clients?", back: "A Code of Conduct — brokers must act with integrity, transparency, fairness, and provide unbiased advice; client funds must be protected." },
  { cat: "Conduct", front: "How are client (premium) funds handled?", back: "They must be kept in trust and protected; RIBO enforces strict standards through monitoring and audits to safeguard client funds." },
  { cat: "Continuing Ed", front: "How many hours of continuing education does RIBO require annually?", back: "8 hours of CE per year to keep an individual licence active." },
  { cat: "Application", front: "How current must a criminal record check be when applying for a licence?", back: "Less than 60 days old at the time of application." },
  { cat: "Application", front: "Does passing the exam guarantee licence eligibility?", back: "No. Additional background checks (criminal record, conflicts of interest with other licensing bodies) are conducted during the formal application." },
  { cat: "Exam", front: "What is the format of the RIB Act equivalency exam?", back: "45 minutes, 20 multiple-choice questions, passing grade 75% (you can miss at most 5)." },
  { cat: "Exam", front: "Who is eligible to write the RIB Act equivalency exam?", back: "Those currently (or within the last year) licensed/employed as a broker in another jurisdiction, or holding an active OTL licence with FSRA." }
];

const QUIZ = [
  { cat: "Basics", q: "RIBO regulates which class of insurance brokers in Ontario?", options: ["Life insurance agents", "General (property & casualty) insurance brokers", "Accident & sickness agents", "Reinsurance underwriters"], answer: 1, why: "RIBO is the self-regulatory body for general (P&C) insurance brokers under the RIB Act." },
  { cat: "Basics", q: "Which of these is NOT part of the legislation a RIBO licensee must comply with?", options: ["The RIB Act", "Ontario Regulation 991", "By-Law No. 2", "The Compulsory Auto Insurance Act By-Law No. 5"], answer: 3, why: "Licensees comply with the RIB Act, Regs 989/990/991, and By-Laws No. 1, 2, 3. There is no 'By-Law No. 5.'" },
  { cat: "Licensing", q: "An individual must pass the qualifying exam to register under which regulation and section?", options: ["Reg 989, s.2", "Reg 990, s.10", "Reg 991, s.5", "Reg 991, s.12"], answer: 2, why: "Ontario Regulation 991, Section 5 sets the individual registration requirements, including the exam." },
  { cat: "Licensing", q: "Which licence level is described as entry-level and must work under supervision?", options: ["Level 1", "Level 2", "Level 3", "Principal Broker"], answer: 0, why: "Level 1 is entry-level and works under the supervision of a Principal Broker." },
  { cat: "Licensing", q: "Which is required to REGISTER but NOT required to take the exam?", options: ["A government-issued ID", "Employment by a RIBO-registered brokerage", "A passing exam score", "A study course"], answer: 1, why: "Employment/sponsorship is needed for registration but not to sit the exam." },
  { cat: "Principal Broker", q: "A Principal Broker must hold which type of licence?", options: ["A restricted Level 1 licence", "A Level 2 supervised licence", "An unrestricted Level 3 licence", "Any licence in good standing"], answer: 2, why: "The PB must be a Level 3 unrestricted licensee responsible for the firm's compliance." },
  { cat: "Principal Broker", q: "Who may act in the place of a Principal Broker?", options: ["Any Level 1 broker", "A Deputy Principal Broker meeting the same requirements", "An office manager", "The firm's accountant"], answer: 1, why: "A PB may appoint one or more Deputy PBs, who must meet the same eligibility requirements." },
  { cat: "Principal Broker", q: "Within the corporation, a Principal Broker must also be:", options: ["A shareholder only", "An officer or director", "An external consultant", "A licensed adjuster"], answer: 1, why: "The PB must be an officer or director (or partner/sole proprietor, as applicable)." },
  { cat: "Firm", q: "Before a brokerage can sell general insurance in Ontario, it must:", options: ["File annual taxes with CRA", "Register and be approved as an active firm licensee", "Join the IBAO", "Obtain an OTL licence"], answer: 1, why: "A firm must register as an active firm licensee and have it approved before conducting insurance business." },
  { cat: "Firm", q: "To deal in auto insurance, a firm must be assigned a Facility Servicing Carrier by:", options: ["FSRA", "The Facility Association", "RIBO directly", "The Ontario Ministry of Finance"], answer: 1, why: "Under the Compulsory Automobile Insurance Act, the Facility Association assigns the Facility Servicing Carrier." },
  { cat: "Conduct", q: "Every registered insurance broker must be:", options: ["Bonded and covered by E&O insurance", "A member of a union", "A Level 3 licensee", "Bilingual"], answer: 0, why: "Brokers must be bonded and carry Errors & Omissions (E&O) coverage." },
  { cat: "Continuing Ed", q: "How many CE hours per year does RIBO require to keep a licence active?", options: ["4 hours", "8 hours", "15 hours", "30 hours"], answer: 1, why: "RIBO requires 8 hours of continuing education annually." },
  { cat: "Application", q: "A criminal record check submitted with a licence application must be:", options: ["Less than 6 months old", "Less than 60 days old", "Less than 1 year old", "No age limit"], answer: 1, why: "The criminal record check must be current — less than 60 days old." },
  { cat: "Exam", q: "What score is needed to pass the RIB Act equivalency exam?", options: ["50%", "60%", "70%", "75%"], answer: 3, why: "The passing grade is 75% — out of 20 questions, you can miss at most 5." },
  { cat: "Exam", q: "How many questions and how long is the equivalency exam?", options: ["50 questions, 90 minutes", "20 questions, 45 minutes", "100 questions, 2 hours", "20 questions, 20 minutes"], answer: 1, why: "It is 20 multiple-choice questions in 45 minutes." }
];

const FILL = [
  { cat: "Basics", text: "RIBO stands for the Registered Insurance ______ of Ontario.", answer: "Brokers", hint: "The professionals it regulates" },
  { cat: "Basics", text: "The governing legislation behind RIBO is the RIB ______.", answer: "Act", hint: "A piece of legislation" },
  { cat: "Licensing", q: "An individual qualifies to register under Ontario Regulation ______, Section 5.", text: "An individual qualifies to register under Ontario Regulation ______, Section 5.", answer: "991", hint: "989, 990, or 991" },
  { cat: "Licensing", text: "A Level ______ licensee is qualified to act as a Principal Broker.", answer: "3", hint: "1, 2, or 3" },
  { cat: "Principal Broker", text: "A Principal Broker may appoint a ______ Principal Broker to act in their place.", answer: "Deputy", hint: "Stand-in role" },
  { cat: "Principal Broker", text: "A Principal Broker must be an officer or ______ of the corporation.", answer: "director", hint: "Board-level corporate role" },
  { cat: "Conduct", text: "Every broker must be bonded and covered by an Errors & ______ (E&O) policy.", answer: "Omissions", hint: "The 'O' in E&O" },
  { cat: "Firm", text: "To deal in auto insurance, a firm must be assigned a Facility Servicing Carrier by the ______ Association.", answer: "Facility", hint: "Same word as the carrier name" },
  { cat: "Continuing Ed", text: "RIBO requires ______ hours of continuing education each year.", answer: "8", hint: "Single digit" },
  { cat: "Application", text: "A criminal record check must be less than ______ days old when applying.", answer: "60", hint: "Two months" },
  { cat: "Exam", text: "The passing grade on the equivalency exam is ______ percent.", answer: "75", hint: "Three out of four" },
  { cat: "Exam", text: "The equivalency exam has ______ multiple-choice questions.", answer: "20", hint: "Miss at most 5" }
];
