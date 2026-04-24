import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Portfolio } from './models/Portfolio.js';

dotenv.config();

const DATA = {
  id: 'portfolio-main',
  person: {
    name: "Tanmay Datta", title: "Agricultural Economist",
    institution: "Sher-e-Bangla Agricultural University", location: "Dhaka-1207, Bangladesh",
    email: "tanmaydatta67@gmail.com", phone: "(+880) 1758279651",
    about: "I am a graduate in Agricultural Economics from Sher-e-Bangla Agricultural University, Bangladesh, with a strong research focus on food and nutrition security, climate-smart agriculture, and development economics. I possess practical experience in both field-based and quantitative research, including primary data collection, data management, and advanced statistical and machine learning analysis using R, SPSS, and Stata.\nI have contributed to peer-reviewed publications and ongoing research projects addressing agricultural productivity, climate adaptation, and socio-economic development. I am committed to producing rigorous, data-driven research that informs policy and supports sustainable and inclusive development.",
    interests: ["Development Economics", "Agricultural Productivity", "Climate Resilience", "Food & Nutrition Security", "Household Welfare", "Econometrics", "Machine Learning in Agriculture"],
    links: [
      { label: "LinkedIn", url: "https://linkedin.com/in/tanmay-datta-a7a23719b", icon: "in" },
      { label: "Google Scholar", url: "https://scholar.google.com/citations?user=fNbF88wAAAAJ&hl=en", icon: "gs" },
      { label: "ResearchGate", url: "https://www.researchgate.net/profile/Tanmay-Datta-3", icon: "rg" },
      { label: "ORCID", url: "https://orcid.org/0009-0000-5548-4426", icon: "or" },
    ],
    image: "https://i.ibb.co.com/0RcCkzb9/tanmaypic.png",
  },
  publications: [
    { authors: "Sarker, M.M.R., Aleen, M.J. & Datta, T.", year: 2025, title: "Productivity of Food and Self-Sufficiency in Rice Production in Bangladesh", journal: "Economics", details: "12(3), pp. 214–226", url: "https://www.davidpublisher.com/index.php/Home/Article/index?id=52177.html" },
    { authors: "Sarker, M.M.R., Aleen, M.J. & Datta, T.", year: 2025, title: "Agricultural Transformation and Its Contribution to Economic Development in South Asian and African Countries", journal: "Asian Journal of Advances in Agricultural Research", details: "25(1), pp. 19–31", url: "https://journalajaar.com/index.php/AJAAR/article/view/577" },
  ],
  underReview: [
    { title: "Determinants of Climate-Smart Agriculture (CSA) in Mushroom Farming: Dual Application of Bayesian and Machine Learning Approach", journal: "Scientific Reports" },
    { title: "Multilevel Model Assessing Women's ICT Adoption in Bangladesh", journal: "Social Sciences & Humanities" },
    { title: "Evaluating Machine Learning Models for Intimate Partner Violence Detection in Bangladesh", journal: "Sociology" },
    { title: "The Impact of Climate Change and Renewable Energy on Agricultural Productivity in Bangladesh: An Empirical Assessment Using ARDL Approach", journal: "Discover Sustainability" },
  ],
  workingPapers: [
    { title: "Pathways from Household Food Insecurity and Undernutrition to Under-Five Mortality: Systematic Evidence from Asian Countries", role: "First Author" },
    { title: "Child Education in Indigenous Communities: Barriers, Enablers and Policy Responses Across South Asian Countries", role: "First Author" },
    { title: "Climate-Smart Agriculture and Household Well-Being: Food Security, Poverty and Resilience Outcomes in Asia and Africa", role: "First Author" },
    { title: "Crop Insurance: Why Are Farmers Reluctant to Adopt Crop Insurance Over Traditional Risk Management Strategies?", role: "Co-Author" },
    { title: "The U.S. Withdrawal from the Paris Agreement: Implications for Global Climate Finance and Carbon Emission Space", role: "Co-Author" },
    { title: "The Role of Women's Asset Ownership in Child Health and Nutrition", role: "Co-Author" },
    { title: "Household Food Security, Determinants and Coping Strategies Among Smallholder Farmers in Riverbank and Haor Areas of Bangladesh", role: "Co-Author" },
    { title: "Data-Driven IoT Applications in Livestock Farming: Evolution, Adoption, and Economic Impact", role: "Co-Author" },
    { title: "Transboundary Animal Diseases and Their Economic Impact on Smallholder Livestock Systems", role: "Co-Author" },
  ],
  research: [
    {
      role: "Research Associate", color: "#2e8b6b",
      dept: "Dept. of Agricultural Statistics, Faculty of Agribusiness Management, SAU",
      projects: [
        { period: "Jul 2024–Jan 2025", title: "Impact of CSA Technologies on Food Security in Haor Area, Sunamganj", funder: "SAURES", bullets: ["Farm-level data collection on CSA technologies and household food security", "Research report writing and final project documentation"] },
        { period: "Sep–Nov 2024", title: "2024 Bangladesh Shrimp Survey", funder: "ADB Institute / University of Tokyo", bullets: ["Primary data collection from shrimp-farming households and stakeholders", "Structured data entry and dataset cleaning for subsequent analysis", "Fieldwork coordination under Prof. Dr. Md. Mizanur Rahman Sarker"] },
        { period: "Jan–Jun 2023", title: "Validation and Adoption of CSTs for Shrimp Farming in Coastal Ecosystems", funder: "Ministry of Science & Technology, Bangladesh", bullets: ["Field implementation and data collection in coastal shrimp-farming areas", "Prepared summary documents for ministry submission"] },
      ],
    },
    {
      role: "Research Assistant", color: "#0d9e72",
      dept: "Dept. of Agricultural Statistics, Faculty of Agribusiness Management, SAU",
      projects: [
        { period: "Jun 2023–Jun 2024", title: "Impact of CSA in Mushroom Farming: Classical & Machine Learning Approaches", funder: "SAURES", bullets: ["Data entry, cleaning and organisation for farm-level survey data", "Contributed to manuscript preparation and report writing"] },
        { period: "Apr 2023–Jun 2024", title: "ML Algorithms to Predict Depression & Suicidal Behaviours Among University Students", funder: "University Grants Commission (UGC), Bangladesh", bullets: ["Data entry, coding and statistical/ML analysis using R and SPSS", "Drafted analytical sections of project reports and manuscripts"] },
        { period: "Jun 2023–Jun 2024", title: "Impact of CSA in Rice Farming in Coastal Ecosystems", funder: "Ministry of Science & Technology, Bangladesh", bullets: ["Data entry and database management for coastal rice-farming surveys"] },
        { period: "Dec 2022–Jun 2023", title: "KAP Toward Environmental Education: Secondary-Level Students in Bangladesh", funder: "Ministry of Science & Technology, Bangladesh", bullets: ["Data entry, cleaning and preliminary statistical analysis", "Assisted in preparing research reports and presentations"] },
      ],
    },
  ],
  conferences: [
    { type: "Oral Presentation", event: "CUKUROVA 16th International Scientific Research Conference", location: "Adana, Türkiye (Online)", date: "Nov 2025", note: "Household food security & climate change adaptation in haor and riverbank areas of Bangladesh" },
    { type: "Abstract Accepted", event: "6th International Conference on Agriculture, Food Security and Safety 2025 (Hybrid)", location: "Kuala Lumpur, Malaysia", date: "Aug 2025", note: "" },
    { type: "Poster Presentation", event: "7th International Scientific Conference on Food Safety and Health (ISCFSH)", location: "Bangladesh", date: "May 2025", note: "Organised by Bangladesh Society for Safe Food (BSSF)" },
    { type: "Abstract Accepted", event: "International Conference on Smart Agriculture, Environment and Global Warming (SAEGW-2025)", location: "Daegu, South Korea (Hybrid)", date: "May 2025", note: "International Society for Research (ISR)" },
  ],
  experience: [{
    role: "Junior Executive — Communication & Public Relations",
    org: "Greeniculture Agrotech Limited", location: "Dhaka, Bangladesh",
    period: "May 2021 – March 2023",
    bullets: ["Supported corporate communication and public relations activities", "Prepared notices, content, and stakeholder communications", "Coordinated with internal teams to maintain professional relationships"],
    award: "Best Employee of the Month — September 2021",
  }],
  leadership: [
    { role: "Club Development Adviser", org: "ICT & Career Development Club, SAU", period: "Feb 2025 – Present", icon: "🏛" },
    { role: "President", org: "BADHAN Voluntary Blood Donors' Organisation, SAU Unit", period: "Jan 2023 – Dec 2023", icon: "🩸" },
    { role: "Secretary", org: "Rotaract Club of Dhaka Mid City Green", period: "Jul 2023 – Jun 2024", icon: "🔄" },
    { role: "Zonal Secretary, Zone 3A", org: "Rotaract District Organisation 3281, Bangladesh", period: "May 2023 – May 2024", icon: "🌐" },
    { role: "Vice-President", org: "Entrepreneurship Development Club, SAU", period: "May 2023 – Feb 2025", icon: "💡" },
    { role: "Head of Event Management", org: "Hult Prize at SAU", period: "Aug 2020 – Jul 2021", icon: "🏆" },
  ],
  skills: ["R (R Programming)", "Stata", "SPSS", "MS Word / Excel / PowerPoint"],
  competencies: ["Econometric Analysis", "Survey Design", "Data Cleaning", "Academic Writing", "Policy Writing", "Machine Learning", "R Programming", "SPSS Modelling"],
  trainings: [
    { title: "Agri-Science Leadership Development Training (Virtual)", period: "Nov–Dec 2020" },
    { title: "SPSS Training for Agricultural Experiments and Research", period: "Nov 2024 – Jan 2025" },
    { title: "Training on Data Analysis (R and SPSS)", period: "May 7–8, 2025" },
  ],
  workshops: [
    { title: "Turning SDGs into Local Action: Lessons from University-Led Climate and Planetary Health Initiatives", description: "Pre-conference workshop exploring sustainable development goals and their local implementation through university-led climate and planetary health initiatives.", organizer: "International Conference on Sustainable Development Goals (ICSDG 2026)", date: "Feb 26, 2026", mode: "Online" },
  ],
  education: [
    { degree: "B.Sc. (Hons.) in Agricultural Economics", school: "Sher-e-Bangla Agricultural University", location: "Dhaka 1207, Bangladesh", year: "Passing year: 2022; Result Published: 2024" },
    { degree: "Higher Secondary Certificate (HSC), Science", school: "Notre Dame College", location: "Dhaka, Bangladesh", year: "Passing year: 2017" },
    { degree: "Secondary School Certificate (SSC), Science", school: "Comilla Zilla School", location: "Cumilla, Bangladesh", year: "Passing year: 2015" },
  ],
  tests: [
    { name: "GRE General Test", score: "" },
    { name: "IELTS", score: "" },
  ],
};

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✓ Connected to MongoDB for seeding');

    await Portfolio.findOneAndUpdate(
      { id: 'portfolio-main' },
      DATA,
      { upsert: true, new: true }
    );

    console.log('✓ Database successfully seeded with real data!');
    process.exit(0);
  } catch (error) {
    console.error('✗ Seeding error:', error);
    process.exit(1);
  }
}

seed();
