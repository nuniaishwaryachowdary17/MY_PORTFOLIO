/**
 * Everything the site says lives in this file.
 * Edit text, dates and links here. Nothing else needs to change.
 *
 * Links: a project's `links` list can stay empty. The site shows a button only
 * for links that exist, for example:
 *   links: [{ label: 'Code on GitHub', href: 'https://github.com/you/repo' }]
 *
 * Portrait: `photo` is the cut-out in the About section (transparent, 800 x 1000 px).
 * `polaroid` is the square picture in the contact section. Both live in /public.
 */

/** Non-breaking spaces keep the letters together on one line. */
const KLEF = 'K\u00a0L\u00a0E\u00a0F University'

export type Link = { label: string; href: string }

export type ProjectId = 'sewage' | 'federated' | 'citrus' | 'waste' | 'streaming' | 'hate-speech'

export type Project = {
  id: ProjectId
  title: string
  /** Short name on the folder. */
  cover: string
  /** One line in the details card. */
  type: string
  /** One line under the title on the project panel. */
  summary: string
  /** The headline result. Leave out if there is no number to show. */
  stats?: { value: string; label: string }[]
  status?: string
  team?: string
  funding?: string
  problem: string
  approach: string
  result: string
  stack: string[]
  links: Link[]
  demoNote: string
}

export const site = {
  title: 'Aishwarya Nuni (Ash) | ML researcher, M.S. Computer Science',
  description:
    'Aishwarya Nuni is an ML researcher and M.S. Computer Science student at Georgia State University. Open to ML/AI and software internships and 2027 full-time roles.',
}

export const person = {
  firstName: 'Aishwarya',
  lastName: 'Nuni',
  nickname: 'Ash',
  pill: 'Open to 2027 roles',
  headline:
    'ML researcher and M.S. Computer Science student building deep learning for real-world problems',
  seeking: 'I’m looking for ML/AI and software internships, plus 2027 full-time roles.',
  location: 'I live in Atlanta, GA, and I’ll relocate anywhere in the US.',
  email: 'aishwaryanuni777@gmail.com',
  github: 'https://github.com/nuniaishwaryachowdary17',
  linkedin: 'https://www.linkedin.com/in/nuni-aishwarya-24596b26a',
  resume: 'Aishwarya-Nuni-Resume.pdf',
}

export const portrait: { photo: string | null; alt: string; polaroid: string | null; polaroidAlt: string } = {
  photo: '/headshot.webp',
  alt: 'Ash in sunglasses, a black jacket and a backpack, looking to the left',
  polaroid: '/photo.jpg',
  polaroidAlt: 'Ash outdoors in front of misty green mountains',
}

export const intro = {
  heading: 'About me',
  script: 'Hi there, I’m Ash!',
  paragraphs: [
    'I train deep learning models on messy, real data. Right now that means photos of sewage infrastructure in Salvador, Brazil, where a good classifier can help show which places need attention.',
    'I also like the part after the model works. I’ve put models behind REST APIs, built a React dashboard for one and packed the whole system into Docker.',
    'I’m finishing my M.S. at Georgia State University with a 4.0 GPA, and I graduate in May 2027.',
  ],
}

export const projectsHeading = 'Projects'

export const projects: Project[] = [
  {
    id: 'sewage',
    title: 'Sewage Infrastructure Classifier',
    cover: 'Sewage',
    type: 'Multi-institution research',
    summary: 'Reads field photos from Salvador, Brazil and classifies sewage infrastructure vulnerabilities.',
    status: 'Manuscript in preparation for PLOS Water',
    team: 'Research with Georgia State University, the Federal University of Bahia and UNC Chapel Hill, advised by Dr. Christine Stauber and Dr. Haoxin Wang.',
    funding: 'Wellcome Trust, HORIZON-EU and NIH Fogarty',
    problem:
      'Broken or exposed sewage infrastructure is a public health problem. The evidence sits in field photos, and sorting them by hand is slow.',
    approach:
      'I use transfer learning on ResNet50V2. Focal loss keeps the model working on the hard examples, MixUp blends training images so it memorizes less, and test-time augmentation averages several views of each photo.',
    result:
      'The manuscript is in preparation for PLOS Water. The results aren’t final, so I’m not showing an accuracy figure yet.',
    stack: ['Python', 'TensorFlow', 'ResNet50V2', 'Transfer learning', 'Focal loss', 'MixUp'],
    links: [],
    demoNote: 'The image is an abstract pattern, not a field photo, and the label is an example.',
  },
  {
    id: 'federated',
    title: 'Robust Federated Learning',
    cover: 'Federated',
    type: 'Team project',
    stats: [
      { value: '98.65%', label: 'No attack' },
      { value: '10.46%', label: 'Under attack' },
      { value: '98.59%', label: 'With our defense' },
    ],
    summary: 'Finds the clients that are poisoning a shared model and shuts them out.',
    team: 'Built by a team of three.',
    problem:
      'In federated learning, many clients train one model without sharing their data. The server has to trust their updates, so malicious clients can wreck the model for everyone.',
    approach:
      'Our three-person team trained a PyTorch model on MNIST across 10 clients, attacked it, then added malicious client detection so the server could leave bad updates out.',
    result:
      'Accuracy was 98.65% with no attack. Under attack it fell to 10.46%. With our defense on, it came back to 98.59%.',
    stack: ['PyTorch', 'Federated learning', 'MNIST'],
    links: [],
    demoNote: 'The three accuracy figures are from our experiments. The number of clients you click is not part of the measurement.',
  },
  {
    id: 'citrus',
    title: 'Citrus Disease Detection',
    cover: 'Citrus',
    type: 'Published research',
    stats: [
      { value: '94.3%', label: 'Validation accuracy' },
      { value: '6', label: 'Classes' },
      { value: '2024', label: 'Published at ICETCAI' },
    ],
    summary: 'Spots disease on citrus, then shows where it looked.',
    status: 'Published at ICETCAI 2024',
    problem:
      'Citrus diseases can look alike, and a bare label gives you no reason to trust it.',
    approach:
      'We compared VGG16 and ResNet18 in PyTorch on six classes. I led model benchmarking and statistical analysis. Grad-CAM heatmaps show which part of the image drove each prediction.',
    result: 'The work reached 94.3% validation accuracy, and the paper was published at ICETCAI 2024.',
    stack: ['Python', 'PyTorch', 'CNNs', 'Grad-CAM', 'OpenCV', 'scikit-learn'],
    links: [],
    demoNote: 'The leaf is a drawing and the heatmap follows your cursor. No model is running here.',
  },
  {
    id: 'waste',
    title: 'Waste Classification',
    cover: 'Waste',
    type: 'Team project',
    stats: [
      { value: '~92%', label: 'Accuracy' },
      { value: '6', label: 'Classes' },
      { value: '3', label: 'People on the team' },
    ],
    summary: 'Sorts photos of waste into six classes.',
    team: 'Built by a team of three.',
    problem: 'Recycling only works when things land in the right bin, and sorting by eye doesn’t scale.',
    approach: 'Our three-person team built an image classifier on ResNet50V2 that puts each photo into one of six classes.',
    result: 'It reached about 92% accuracy.',
    stack: ['ResNet50V2', 'CNNs'],
    links: [],
    demoNote: 'The items and bin names are drawings for this demo, not the dataset’s class names.',
  },
  {
    id: 'streaming',
    title: 'Adaptive Bitrate Streaming',
    cover: 'Streaming',
    type: 'Graduate research',
    summary: 'Teaches agents to keep video quality steady when the network isn’t.',
    problem:
      'A video player has to guess how much quality the network can carry. Guess high and it stalls. Keep changing your mind and the picture jumps around.',
    approach:
      'I extended Pensieve (SIGCOMM 2017) with multi-agent PPO. The agents train together and act on their own, and the reward is shaped around how watching behaves in practice.',
    result: 'The result is a set of streaming policies trained for steadier quality under adversarial network conditions.',
    stack: ['Python', 'PyTorch', 'Reinforcement learning', 'Multi-agent PPO', 'OpenAI Gym'],
    links: [],
    demoNote: 'A simple rule picks the quality here. The trained policy is not running in your browser.',
  },
  {
    id: 'hate-speech',
    title: 'Hate Speech Detection',
    cover: 'Hate speech',
    type: 'Academic capstone',
    stats: [
      { value: '0.91', label: 'F1 score' },
    ],
    summary: 'A full-stack classifier, from the text box to the model and back.',
    problem: 'A text classifier in a notebook helps nobody. People need somewhere to send a message and get an answer.',
    approach:
      'I fine-tuned BERT, put it behind a Spring Boot REST API with a MySQL database, built a React dashboard and packed all of it into Docker.',
    result: 'The classifier scored an F1 of 0.91, and the whole system runs in containers.',
    stack: ['Python', 'BERT', 'Spring Boot', 'REST APIs', 'MySQL', 'React', 'Docker'],
    links: [],
    demoNote: 'The message and its answer are fixed. Nothing is sent anywhere.',
  },
]

export const alsoBuilding = {
  heading: 'Also building',
  items: [
    {
      title: 'MemoryMap',
      note: 'In progress',
      text: 'My MS project. It predicts where misplaced objects are from photos and habits.',
      links: [] as Link[],
    },
    {
      title: 'AuraBeat',
      note: 'Hackathon',
      text: 'A music game I built with a hackathon team. I owned the FastAPI backend and the audio timing.',
      links: [] as Link[],
    },
  ],
}

export const experienceHeading = 'Experience'
export const experience = [
  {
    role: 'Graduate Research Assistant',
    place: 'Georgia State University',
    dates: 'Jan 2026 to present',
    text: 'I use deep learning to classify sewage infrastructure vulnerabilities from images of Salvador, Brazil. I also manage the REDCap data behind the study: more than 3,000 records across Brazil and the United States.',
    detail: 'Advised by Dr. Christine Stauber and Dr. Haoxin Wang.',
  },
  {
    role: 'AI Engineering Intern',
    place: 'Campalin Innovations, remote',
    dates: 'Summer 2023',
    text: 'I built financial risk and loan eligibility models with 88%+ accuracy. I wrote the preprocessing pipelines, using SMOTE to balance the classes, and served the model through a Spring Boot REST API.',
  },
  {
    role: 'Undergraduate Research Assistant',
    place: KLEF,
    dates: 'Aug 2022 to May 2024',
    text: 'I supported three faculty projects: one in NLP, one in disease detection and one in IoT health monitoring.',
  },
  {
    role: 'Technical Mentor',
    place: KLEF,
    dates: '2022 to 2024',
    text: 'I taught ML workshops to 50+ students and mentored four capstone teams. Three of them won distinction.',
  },
]

export type PlaceId = 'guntur' | 'atlanta' | 'salvador' | 'chapelhill'
export const places: Record<PlaceId, { label: string; lat: number; lon: number }> = {
  guntur: { label: `${KLEF}, India`, lat: 16.44, lon: 80.62 },
  atlanta: { label: 'Atlanta', lat: 33.75, lon: -84.39 },
  salvador: { label: 'Salvador', lat: -12.97, lon: -38.5 },
  chapelhill: { label: 'Chapel Hill', lat: 35.91, lon: -79.05 },
}

export const journey = {
  heading: 'Journey',
  script: 'India, Atlanta and Brazil',
  hint: 'Pick a stop, or drag the globe.',
  stops: [
    {
      title: 'India to Atlanta',
      text: `I studied AI and Data Science at ${KLEF}, then moved to Atlanta for my M.S. at Georgia State.`,
      from: 'guntur' as PlaceId,
      to: 'atlanta' as PlaceId,
      start: { lat: 14, lon: 78, zoom: 1 },
      view: { lat: 44, lon: -66, zoom: 1 },
    },
    {
      title: 'Atlanta to Salvador',
      text: 'My research images come from Salvador, Brazil. The Federal University of Bahia is a partner on the project.',
      from: 'atlanta' as PlaceId,
      to: 'salvador' as PlaceId,
      view: { lat: 10, lon: -62, zoom: 1.12 },
    },
    {
      title: 'Atlanta to Chapel Hill',
      text: 'UNC Chapel Hill is the other research partner.',
      from: 'atlanta' as PlaceId,
      to: 'chapelhill' as PlaceId,
      view: { lat: 34.6, lon: -81.5, zoom: 2 },
    },
  ],
}

export const research = {
  heading: 'Research',
  entries: [
    {
      status: 'Published',
      venue: 'ICETCAI 2024',
      title: 'Citrus disease detection',
      text: 'CNNs in PyTorch with Grad-CAM, six classes, 94.3% validation accuracy. I’m a co-author and led model benchmarking and statistical analysis.',
      links: [] as Link[],
    },
    {
      status: 'In preparation',
      venue: 'PLOS Water',
      title: 'Sewage infrastructure classification',
      text: 'Transfer learning on field images from Salvador, Brazil. Advised by Dr. Christine Stauber and Dr. Haoxin Wang.',
      links: [] as Link[],
    },
  ],
  partners: { label: 'Partners', list: ['Federal University of Bahia', 'UNC Chapel Hill'] },
  funders: { label: 'Funders', list: ['Wellcome Trust', 'HORIZON-EU', 'NIH Fogarty'] },
}

/** `usedIn` links a skill to projects. */
export type Skill = { name: string; usedIn: ProjectId[]; also?: string }
export const skills: {
  heading: string
  intro: string
  groups: { name: string; items: Skill[] }[]
} = {
  heading: 'Skills & certificates',
  intro: 'Choose a skill to see the projects that used it.',
  groups: [
    {
      name: 'Machine learning',
      items: [
        { name: 'PyTorch', usedIn: ['federated', 'citrus', 'streaming'] },
        { name: 'TensorFlow', usedIn: ['sewage'], also: 'Google TensorFlow Developer certificate, 2023' },
        { name: 'Transfer learning', usedIn: ['sewage'] },
        { name: 'CNNs', usedIn: ['sewage', 'citrus', 'waste'] },
        { name: 'scikit-learn', usedIn: ['citrus'] },
        { name: 'Reinforcement learning', usedIn: ['streaming'] },
        { name: 'Federated learning', usedIn: ['federated'] },
      ],
    },
    {
      name: 'Languages',
      items: [
        { name: 'Python', usedIn: ['sewage', 'citrus', 'streaming', 'hate-speech'], also: 'AuraBeat, through FastAPI' },
        { name: 'SQL', usedIn: ['hate-speech'] },
        { name: 'JavaScript', usedIn: ['hate-speech'] },
        { name: 'C', usedIn: [] },
        { name: 'C++', usedIn: [] },
      ],
    },
    {
      name: 'Web and backend',
      items: [
        { name: 'React', usedIn: ['hate-speech'] },
        { name: 'FastAPI', usedIn: [], also: 'AuraBeat, a hackathon music game' },
        { name: 'REST APIs', usedIn: ['hate-speech'], also: 'My internship at Campalin Innovations' },
        { name: 'Spring Boot', usedIn: ['hate-speech'], also: 'My internship at Campalin Innovations' },
        { name: 'MySQL', usedIn: ['hate-speech'] },
      ],
    },
    {
      name: 'Tools and cloud',
      items: [
        { name: 'Docker', usedIn: ['hate-speech'] },
        { name: 'Git', usedIn: [] },
        { name: 'AWS', usedIn: [], also: 'AWS Cloud Practitioner, 2024' },
        { name: 'Google Cloud', usedIn: [], also: 'Google Associate Cloud Engineer, 2024' },
        { name: 'Tableau', usedIn: [] },
        { name: 'REDCap', usedIn: ['sewage'] },
      ],
    },
  ],
}

export const education = {
  heading: 'Education',
  schools: [
    {
      degree: 'M.S. Computer Science',
      school: 'Georgia State University',
      dates: 'Aug 2025 to May 2027 (expected)',
      score: 'GPA 4.0',
    },
    {
      degree: 'B.Tech, AI and Data Science',
      school: `${KLEF}, India`,
      dates: 'Completed May 2025',
      score: 'CGPA 8.91/10, top 5%',
    },
  ],
  certifications: [
    { name: 'AWS Cloud Practitioner', by: 'Amazon Web Services', year: '2024' },
    { name: 'Associate Cloud Engineer', by: 'Google', year: '2024' },
    { name: 'TensorFlow Developer', by: 'Google', year: '2023' },
  ],
  languages: ['English', 'Telugu', 'Hindi'],
}

export const contact = {
  heading: 'Get in touch!',
  text: 'If you’re hiring for ML/AI or software, for an internship or a 2027 start, I’d love to hear from you. Email is the fastest way to reach me.',
}
