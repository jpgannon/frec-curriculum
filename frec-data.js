/* frec-data.js — shared data for FREC Curriculum site */
/* Source: VT FREC April 2026 Curriculum Retreat slide decks + VT Banner Timetable Spring/Fall 2026 */

const MAJORS = ['FOR','EDS','ERM','ECS','WRPM'];
const MAJOR_NAMES = {
  FOR:  'Forestry',
  EDS:  'Environmental Data Science',
  ERM:  'Environmental Resources Management',
  ECS:  'Environmental Conservation & Society',
  WRPM: 'Water: Resources, Policy & Management',
};
const MAJOR_COLORS = {
  FOR:  '#a0522d', EDS:  '#2e6da4', ERM:  '#2d7a4f',
  ECS:  '#7a3a8a', WRPM: '#1a6678',
};
const MAJOR_COLORS_L = {
  FOR: '#c8845a', EDS: '#5b9dd4', ERM: '#52a878',
  ECS: '#a865bb', WRPM: '#3a9ab5',
};

const THEMES = {
  ecology:  { label:'Ecology & forest science',         color:'#52a878' },
  meas:     { label:'Measurement & quantitative',       color:'#e8a44a' },
  water:    { label:'Water & hydrology',                color:'#3a9ab5' },
  policy:   { label:'Policy, economics & law',          color:'#a865bb' },
  comms:    { label:'Communication & professional',     color:'#d4766a' },
  datatech: { label:'Data science & technology',        color:'#4fb8c0' },
  mgmt:     { label:'Management & planning',            color:'#c8a96e' },
};

// ── LEARNING OBJECTIVES (from slide decks) ──────────────────────────────────
const OBJECTIVES = {
  FOR: [
    { t:['ecology'],           lo:'Identify native and naturalized woody plants' },
    { t:['meas'],              lo:'Measure and quantify forest resources' },
    { t:['ecology','mgmt'],    lo:'Apply forest ecology and silvicultural principles to assessment and management of forests and associated resources' },
    { t:['mgmt','policy'],     lo:'Engage in comprehensive forest management planning integrating human needs with ecological dynamics of forest systems' },
    { t:['policy'],            lo:'Apply principles of policy analysis to issues related to forest resources' },
    { t:['comms'],             lo:'Demonstrate and apply professional ethics, skills, and conduct in the context of managing forest resources' },
    { t:['mgmt'],              lo:'Analyze and evaluate harvesting equipment and systems design, application, and productivity (Operations & Business track)' },
    { t:['mgmt','policy'],     lo:'Evaluate financial (business) performance of forestry activities (Operations & Business track)' },
    { t:['water','mgmt'],      lo:'Assess soil and watershed impacts and institute mitigations of forest management activities (Resources Management track)' },
    { t:['mgmt'],              lo:'Assess outdoor recreation impacts and institute mitigations of forest management activities (Resources Management track)' },
    { t:['ecology','mgmt'],    lo:'Identify and evaluate causes of disturbance and degradation of urban forest ecosystems (Urban & Community track)' },
    { t:['meas','mgmt'],       lo:'Select and implement methods to assess urban forests, their benefits, and their values (Urban & Community track)' },
    { t:['policy','mgmt'],     lo:'Recommend policy and management interventions for urban forest equity, sustainability, and performance (Urban & Community track)' },
  ],
  EDS: [
    { t:['ecology'],             lo:'Explain fundamental ecological, biophysical, and human–environment systems relevant to natural resource and environmental management' },
    { t:['ecology','datatech'],  lo:'Interpret environmental data within appropriate scientific and ecological contexts' },
    { t:['meas','datatech'],     lo:'Apply statistical methods and quantitative reasoning to analyze and draw inferences from environmental datasets' },
    { t:['meas','datatech'],     lo:'Evaluate uncertainty, variability, and data limitations in environmental and ecological analyses' },
    { t:['meas','datatech'],     lo:'Select and implement appropriate statistical techniques for environmental data' },
    { t:['datatech'],            lo:'Develop and apply computational workflows for environmental data analysis and visualization, including scripting, modeling, and automation' },
    { t:['datatech'],            lo:'Demonstrate capacity to use modern data science techniques across multiple environments (R, Python, Excel)' },
    { t:['datatech'],            lo:'Manage, clean, store, and retrieve structured and unstructured datasets using relational databases' },
    { t:['datatech'],            lo:'Apply predictive modeling using statistical and machine learning models' },
    { t:['datatech'],            lo:'Apply artificial intelligence to enhance and accelerate data science workflows' },
    { t:['meas','datatech'],     lo:'Collect, process, and analyze geospatial and remotely sensed data relevant to environmental applications' },
    { t:['datatech'],            lo:'Integrate data from field measurements, sensors, imagery, and spatial databases into coherent analytical frameworks' },
    { t:['policy','mgmt'],       lo:'Integrate environmental data science outputs with economic, policy, and management considerations' },
    { t:['policy','comms'],      lo:'Use data-driven evidence to inform natural resource and environmental decision-making, recognizing tradeoffs and stakeholder perspectives' },
    { t:['comms'],               lo:'Communicate environmental data analyses effectively through written reports, oral presentations, and data visualizations' },
    { t:['comms'],               lo:'Translate complex quantitative findings for technical and non-technical audiences, including decision-makers and stakeholders' },
    { t:['comms'],               lo:'Demonstrate ethical reasoning in the collection, management, and use of environmental data (data quality, transparency, responsible use)' },
    { t:['comms'],               lo:'Apply professional standards and collaborative skills in interdisciplinary environmental data science settings' },
    { t:['comms','datatech'],    lo:'Demonstrate ethical use of modern artificial intelligence in environmental data science' },
    { t:['mgmt'],                lo:'Synthesize environmental science knowledge and data science skills to address complex, real-world environmental challenges' },
    { t:['datatech','mgmt'],     lo:'Design, implement, and evaluate an end-to-end environmental data science project, from problem formulation through analysis and interpretation' },
  ],
  ERM: [
    { t:['ecology','mgmt'],  lo:'Forested landscapes: Understand forested landscapes as an integrator of aquatic, terrestrial, and human systems that deliver critical ecosystem services' },
    { t:['ecology'],         lo:'Terrestrial systems: Identify and describe the terrestrial components and processes of forested landscapes and how they contribute to ecosystem services' },
    { t:['policy'],          lo:'Human systems: Understand the drivers and consequences of individual and collective human decision-making within the natural environment' },
    { t:['water','ecology'], lo:'Aquatic systems: Understand and assess processes, vulnerabilities, and environmental services of aquatic ecosystems as part of forested landscapes' },
    { t:['mgmt'],            lo:'Management systems: Apply concepts and techniques for integrative management of environmental resources' },
    { t:['ecology'],         lo:'Terrestrial — Abiotic: Characterize abiotic (physical and chemical) properties of terrestrial environments' },
    { t:['ecology'],         lo:'Terrestrial — Biotic: Identify and assess biotic components and ecological processes in forested landscapes' },
    { t:['ecology'],         lo:'Terrestrial — Ecosystems & ecology: Analyze ecosystem structure, function, and dynamics' },
    { t:['meas'],            lo:'Terrestrial — Measurement & assessment: Apply field measurement and assessment techniques for terrestrial systems' },
    { t:['policy'],          lo:'Human — Economics: Apply economic principles to natural resource and environmental decision-making' },
    { t:['policy'],          lo:'Human — Social psychology: Understand behavioral and psychological dimensions of human–environment interactions' },
    { t:['policy'],          lo:'Human — Sociology: Analyze social structures and processes as they relate to environmental management' },
    { t:['meas'],            lo:'Human — Measurement & assessment: Apply social science research methods to assess human dimensions' },
    { t:['water'],           lo:'Aquatic — Watersheds & hydrology: Analyze watershed processes and hydrological systems' },
    { t:['water'],           lo:'Aquatic — Water quality: Assess and interpret water quality conditions and environmental impacts' },
    { t:['water','ecology'], lo:'Aquatic — Aquatic ecosystems: Describe aquatic ecosystem structure, function, and services' },
    { t:['meas','water'],    lo:'Aquatic — Measurement & assessment: Apply field and laboratory methods to assess aquatic systems' },
    { t:['mgmt'],            lo:'Management — Terrestrial: Apply management strategies to terrestrial components of forested landscapes' },
    { t:['policy','mgmt'],   lo:'Management — Human: Facilitate and evaluate human dimensions of environmental management' },
    { t:['water','mgmt'],    lo:'Management — Aquatic: Apply management strategies to aquatic components of forested landscapes' },
    { t:['mgmt'],            lo:'Management — Integrative: Design and evaluate integrative management plans across terrestrial, aquatic, and human systems' },
  ],
  ECS: [
    { t:['ecology','policy'], lo:'Integrate social, cultural, political, and economic principles with foundational ecological understanding to explain, evaluate, and address sustainability and NRM challenges' },
    { t:['policy'],           lo:'Apply principles from the social sciences to address critical sustainability and natural resource management challenges' },
    { t:['comms'],            lo:'Effectively communicate about environmental conservation, natural resource management, and science to a wide range of audiences' },
    { t:['mgmt','comms'],     lo:'Facilitate positive experiences for visitors to nature-based settings in a way that promotes environmental stewardship and resource protection' },
    { t:['comms','mgmt'],     lo:'Environmental Education & Outreach track: Design, implement, and assess environmental education, outreach, and interpretation initiatives that promote stewardship and sustainability' },
    { t:['mgmt'],             lo:'Recreation & Tourism Management track: Develop and assess outdoor recreation planning and management strategies for nature-based settings that meet both present and future needs' },
    { t:['policy','mgmt'],    lo:'Leadership & Sustainability track: Apply leadership skills to participate effectively in environmental governance and collaborative efforts in sustainability' },
  ],
  WRPM: [
    { t:['water','meas'],      lo:'Employ the Science of Water: Describe the fundamental principles of the hydrologic cycle, including physical processes governing water movement through watersheds' },
    { t:['water','meas'],      lo:'Employ the Science of Water: Analyze hydrological data to assess how watershed characteristics (vegetation, climate, geology, land use) influence hydrological fluxes' },
    { t:['water','meas'],      lo:'Analyze Water Quality and Environmental Impact: Analyze the physical, chemical, and biological dimensions of water quality' },
    { t:['water','ecology'],   lo:'Analyze Water Quality and Environmental Impact: Explain how natural processes and human activities degrade water systems' },
    { t:['water','meas'],      lo:'Analyze Water Quality and Environmental Impact: Evaluate the fate and transport of contaminants using field, laboratory, and risk assessment methods' },
    { t:['policy','water'],    lo:'Evaluate Water Law, Policy, and Economics: Analyze domestic and international water law, politics, and policy options for managing water quantity and quality' },
    { t:['policy'],            lo:'Evaluate Water Law, Policy, and Economics: Apply economic concepts and decision-support tools to assess the welfare, equity, and sustainability implications of water policy decisions' },
    { t:['water','mgmt','policy'], lo:'Plan for Sustainable Water Management: Synthesize scientific, legal, and economic knowledge to design and evaluate sustainable approaches to national and global water challenges' },
    { t:['comms','policy'],    lo:'Synthesize and Translate Collaborative Water Solutions: Communicate the impacts of water resource issues, policies, and management alternatives to diverse stakeholders' },
    { t:['mgmt','comms'],      lo:'Synthesize and Translate Collaborative Water Solutions: Integrate knowledge within an interdisciplinary team to develop a collaborative watershed management plan' },
  ],
};

// ── COURSE TITLES ────────────────────────────────────────────────────────────
const COURSE_TITLES = {
  'FREC-1004':'Digital Planet',
  'FREC-1024':'Intro to Environmental Conservation and Society',
  'FREC-1044':'Introduction to Environmental Data Science',
  'FREC-2004':'Forest Ecosystems',
  'FREC-2124':'Forests, Society & Climate',
  'FREC-2214':'Introduction to Land and Field Measurements',
  'FREC-2314':'Forest Biology and Dendrology',
  'FREC-2324':'Dendrology Laboratory',
  'FREC-2414':'Field Experience in FREC',
  'FREC-2514':'Wildland Fire: Ecology and Management',
  'FREC-2554':'Leadership for Global Sustainability',
  'FREC-2614':'Human-Environment Systems',
  'FREC-3044':'Environmental Data Science',
  'FREC-3104':'Principles of Watershed Hydrology',
  'FREC-3214':'Forest Biometrics',
  'FREC-3224':'Forest Biometrics Laboratory',
  'FREC-3314':'Forest Ecology and Silvics',
  'FREC-3324':'Silviculture Principles and Applications',
  'FREC-3354':'Trees in the Built Environment',
  'FREC-3364':'Environmental Silviculture',
  'FREC-3524':'Environmental Interpretation',
  'FREC-3544':'Outdoor Recreation Planning and Management',
  'FREC-3574':'Environmental Education Service Learning',
  'FREC-3714':'Forest Harvesting',
  'FREC-3724':'Forest Boundaries and Roads',
  'FREC-3734':'Forest Fiber Supply',
  'FREC-3754':'Watersheds and Water Quality Monitoring',
  'FREC-3774':'Implementing Sustainability: Navigating the Human Element',
  'FREC-4004':'Professional Skills in Natural Resources',
  'FREC-4014':'Natural Resources Economics',
  'FREC-4044':'Environmental Data Science Capstone',
  'FREC-4114':'Information Technologies for Natural Resource Management',
  'FREC-4214':'Forest Photogrammetry and Spatial Data Processing',
  'FREC-4244':'Hydroinformatics',
  'FREC-4354':'Forest Soil and Watershed Management',
  'FREC-4374':'Forested Wetlands',
  'FREC-4414':'Advanced Wildland Fire Management',
  'FREC-4434':'Natural Resource Policy',
  'FREC-4444':'Integrated Forest Management Practicum',
  'FREC-4454':'Urban and Community Forestry',
  'FREC-4464':'Water Resources Policy and Economics',
  'FREC-4514':'Forest and Tree Pest Management',
  'FIW-2114':'Principles of Fish and Wildlife Conservation',
  'FIW-4464':'Human Dimensions of Fisheries and Wildlife',
  'ENSC-3134':'Soils in the Landscape',
  'ENSC-3604':'Fundamentals of Environmental Science',
  'STAT-3615':'Biological Statistics',
  'WATR-4614':'Watershed Assessment, Management, and Policy',
};

// ── REQUIRED COURSES PER MAJOR ───────────────────────────────────────────────
// Degree core (shared by FOR, EDS, ERM, ECS)
const DEGREE_CORE = ['FREC-2214','FREC-2314','FREC-2324','FREC-2614','FREC-4004','FREC-4014','FREC-4114','FREC-4434'];

const MAJOR_COURSES = {
  FOR: [...DEGREE_CORE,
    'ENSC-3134','FIW-2114','FREC-2414','FREC-2514','FREC-3214','FREC-3224',
    'FREC-3314','FREC-3324','FREC-3714','FREC-3724','FREC-3734','FREC-4214','FREC-4444','FREC-4514'],
  EDS: [...DEGREE_CORE,
    'FREC-1044','FREC-2004','FREC-3044','FREC-4044','FREC-4214','STAT-3615'],
  ERM: [...DEGREE_CORE,
    'ENSC-3134','FIW-2114','FREC-2004','FREC-2414','FREC-3354','FREC-3364',
    'FREC-4214','FREC-4354','FREC-4374','FREC-4464','STAT-3615'],
  ECS: [...DEGREE_CORE,
    'FIW-2114','FIW-4464','FREC-1024','FREC-2004','FREC-2554','FREC-3524','FREC-3544','FREC-3774'],
  WRPM: [
    'ENSC-3604','FREC-3104','FREC-3754','FREC-4244','FREC-4464',
    'FREC-4354','FREC-4374','WATR-4614','STAT-3615'],
};

// ── INSTRUCTORS (Banner Timetable Spring & Fall 2026) ────────────────────────
const INSTRUCTORS = {
  'FREC-1004': { spring:'J.P. Gannon',         fall:null },
  'FREC-1024': { spring:null,                   fall:'Anja Whittington' },
  'FREC-1044': { spring:null,                   fall:'J.P. Gannon' },
  'FREC-2004': { spring:'Brian Strahm',         fall:null },
  'FREC-2124': { spring:'D.J. Putnam',          fall:null },
  'FREC-2214': { spring:'Phil Radtke',          fall:'Phil Radtke' },
  'FREC-2314': { spring:null,                   fall:'Eric Wiseman' },
  'FREC-2324': { spring:'John Seiler',          fall:'Eric Wiseman' },
  'FREC-2414': { spring:'Corey Green',          fall:null },
  'FREC-2514': { spring:null,                   fall:'Adam Coates' },
  'FREC-2554': { spring:'C.C. Oberdoerster',    fall:'C.C. Oberdoerster' },
  'FREC-2614': { spring:'Michael Sorice',       fall:null },
  'FREC-3044': { spring:'Quinn Thomas',         fall:null },
  'FREC-3104': { spring:null,                   fall:'Kevin McGuire' },
  'FREC-3214': { spring:'Corey Green',          fall:null },
  'FREC-3224': { spring:'Corey Green',          fall:null },
  'FREC-3314': { spring:null,                   fall:'Carolyn Copenheaver' },
  'FREC-3324': { spring:'Shane Furze',          fall:null },
  'FREC-3354': { spring:null,                   fall:'Eric Wiseman' },
  'FREC-3364': { spring:'Shane Furze',          fall:null },
  'FREC-3524': { spring:'Anja Whittington',     fall:'Anja Whittington' },
  'FREC-3544': { spring:null,                   fall:null },
  'FREC-3574': { spring:null,                   fall:'Eileen Merritt' },
  'FREC-3714': { spring:null,                   fall:'Michael Berry' },
  'FREC-3724': { spring:'J.A. Vinson',          fall:null },
  'FREC-3734': { spring:'Michael Berry',        fall:null },
  'FREC-3754': { spring:'Daniel McLaughlin',    fall:null },
  'FREC-3774': { spring:'Marc Stern',           fall:null },
  'FREC-4004': { spring:null,                   fall:'Michael Berry' },
  'FREC-4014': { spring:null,                   fall:'Gregory Amacher / Stella Schons' },
  'FREC-4044': { spring:'J.P. Gannon',          fall:null },
  'FREC-4114': { spring:null,                   fall:'J.P. Gannon' },
  'FREC-4214': { spring:'A.L. Ritz',            fall:null },
  'FREC-4244': { spring:'J.P. Gannon',          fall:null },
  'FREC-4354': { spring:null,                   fall:'Ashleigh Kirker' },
  'FREC-4374': { spring:null,                   fall:'Daniel McLaughlin' },
  'FREC-4414': { spring:null,                   fall:'Adam Coates' },
  'FREC-4434': { spring:'Kelly Cobourn',        fall:null },
  'FREC-4444': { spring:'Scott Barrett',        fall:null },
  'FREC-4454': { spring:'Eric Wiseman',         fall:null },
  'FREC-4464': { spring:null,                   fall:'Kelly Cobourn' },
  'FREC-4514': { spring:null,                   fall:'S.M. Salom' },
};

// ── HELPER FUNCTIONS ─────────────────────────────────────────────────────────
function getThemeSet(major) {
  return new Set(OBJECTIVES[major].flatMap(o => o.t));
}
function getSharedThemes(a, b) {
  const ta = getThemeSet(a);
  return [...getThemeSet(b)].filter(t => ta.has(t));
}
function getUniqueThemes(a, b) {
  const tb = getThemeSet(b);
  return [...getThemeSet(a)].filter(t => !tb.has(t));
}
function getDiffLOs(a, b) {
  const ut = new Set(getUniqueThemes(a, b));
  return OBJECTIVES[a].filter(o => o.t.some(t => ut.has(t)));
}
function getSharedCourses(a, b) {
  const sa = new Set(MAJOR_COURSES[a]);
  return MAJOR_COURSES[b].filter(c => sa.has(c));
}
function getCourseInstructors(course) {
  const d = INSTRUCTORS[course];
  if (!d) return [];
  const set = new Set();
  if (d.spring) d.spring.split('/').forEach(i => set.add(i.trim()));
  if (d.fall)   d.fall.split('/').forEach(i => set.add(i.trim()));
  return [...set];
}
function buildFacultyMap() {
  // Returns { instructorName: { courses: [{code, title, spring, fall, majors:[]}] } }
  const map = {};
  MAJORS.forEach(major => {
    MAJOR_COURSES[major].forEach(code => {
      const d = INSTRUCTORS[code];
      if (!d) return;
      const instrs = [];
      if (d.spring) d.spring.split('/').forEach(i => instrs.push(i.trim()));
      if (d.fall)   d.fall.split('/').forEach(i => instrs.push({name: i.trim(), sem:'fall'}));
      // simplified: collect all
      const all = new Set();
      if (d.spring) d.spring.split('/').forEach(i => all.add(i.trim()));
      if (d.fall)   d.fall.split('/').forEach(i => all.add(i.trim()));
      all.forEach(instr => {
        if (!map[instr]) map[instr] = {};
        if (!map[instr][code]) map[instr][code] = { title: COURSE_TITLES[code]||code, spring: d.spring, fall: d.fall, majors: [] };
        if (!map[instr][code].majors.includes(major)) map[instr][code].majors.push(major);
      });
    });
  });
  return map;
}
