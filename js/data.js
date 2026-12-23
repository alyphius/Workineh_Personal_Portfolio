/* All portfolio content lives here. Edit this file, not the pages. */
window.DATA = {
  email: 'workinehdabsie3@gmail.com',
  phone: '+251 973 524 068',
  phoneRaw: '+251973524068',
  github: 'https://github.com/alyphius',
  linkedin: 'https://www.linkedin.com/in/alyphius',

  skills: [
    { cat: 'Programming Languages', items: ['Python','Java','Kotlin','C++','C#','PHP','JavaScript','Prolog'] },
    { cat: 'Web Technologies', items: ['HTML','CSS','JavaScript','Bootstrap','PHP','React','Django'] },
    { cat: 'AI & Data Science', items: ['Artificial Intelligence','Machine Learning','Data Science','Computer Vision','MediaPipe Pose'] },
    { cat: 'Application Development', items: ['Android Development','Web Development','Embedded Systems','Database Management'] },
    { cat: 'Development Tools', items: ['Visual Studio Code','Android Studio','Jupyter Notebook','Google Colab','Git','GitHub'] },
    { cat: 'Frameworks & Technologies', note: 'Working familiarity, learning-stage', sub: [
      ['Frontend', ['React','Next.js']], ['Backend', ['FastAPI','Spring Boot']],
      ['Mobile', ['Flutter','React Native']], ['Desktop', ['Tauri','Electron']],
      ['AI / ML', ['PyTorch','TensorFlow']], ['Game Development', ['Godot','Unity']]
    ] }
  ],

  projects: [
    { t:'SnoozeSense', img:'assets/snoozesense-thumb.jpg', k:'AI-Powered Android Application', repo:'https://github.com/alyphius/SnoozeSense',
      tech:['Python','Librosa','TensorFlow','TensorFlow Lite','Kotlin','Jetpack Compose','LiteRT','Room Database','Jupyter Notebook','Android Studio'],
      d:'Android app combining machine learning and audio processing. The AI model was trained with Python, Librosa and TensorFlow, then converted to a lightweight TensorFlow Lite model for mobile deployment.' },
    { t:'Library Management System', img:'assets/library-thumb.jpg', k:'Android + REST API', repo:'https://github.com/alyphius/LibraryManagementSystem',
      tech:['Kotlin','Jetpack Compose','MVVM','PHP 8','REST API','MySQL','XAMPP'],
      d:'Library management solution with a native Android app (MVVM architecture) and a PHP REST API backend connected to a MySQL database.' },
    { t:'Ultimate Calculator', img:'assets/ultimate-calculator-thumb.webp', k:'Python Desktop Application', repo:'https://github.com/alyphius/UltimateCalculator',
      tech:['Python','CustomTkinter'],
      d:'Multifunctional desktop calculator: scientific and programmer modes (HEX, DEC, OCT, BIN, bitwise), graph plotting, matrix and equation solving, statistics, GPA, financial (loans, mortgages, compound interest), health (BMI, BMR, age), unit and date converters.' },
    { t:'DeveloperHomes', img:'assets/developerhomes-thumb.webp', k:'Web Application', repo:'https://github.com/alyphius/DeveloperHomes',
      tech:['HTML','CSS','JavaScript','MySQL','Visual Studio Code'],
      d:'Functional website built with frontend technologies and MySQL database integration.' },
    { t:'Workineh Personal Portfolio', img:'assets/personal-portfolio-thumb.webp', k:'GitHub Pages', repo:'https://github.com/alyphius/Workineh_Personal_Portfolio',
      tech:['HTML','CSS','JavaScript','GitHub Pages'],
      d:'Portfolio site presenting technical skills, software projects, and professional identity.' }
  ],
  wip: [
    { t:'Bingo Application', repo:'https://github.com/alyphius/Bingo' },
    { t:'Digital Business Management System', repo:'https://github.com/alyphius/DigitalBusinessManagementSystem' },
    { t:'Student Study Planner Application', repo:'https://github.com/alyphius/StudentStudyPlanner' }
  ],

  /* Certificate images: put the files in the /certs folder using the names below. */
  certCategories: [
    { id:'ai', label:'Artificial Intelligence',
      blurb:'Udacity Nanodegree Program, verified completion.' },
    { id:'eshe', label:'Digital Learning Â· e-SHE Courses',
      blurb:'e-SHE, Ministry of Education (verified). Seven courses, all issued March 7, 2025.' }
  ],
  certs: [
    { cat:'ai', code:'', t:'Artificial Intelligence Fundamentals', by:'Udacity', note:'Verified Nanodegree Program Completion', date:'February 24, 2026',
      img:'certs/udacity-ai-fundamentals.jpg', url:'https://www.udacity.com/certificate/e/ffcf37c0-10f8-11f1-a67a-e79eff047d21' },
    { cat:'eshe', code:'OEX100', t:'How to Take a Course', by:'e-SHE Â· Ministry of Education', date:'March 7, 2025',
      img:'certs/eshe-oex100.jpg', url:'https://lms.courses.ethernet.edu.et/certificates/05079ac8eeee48fcb9c52dae9a6164c8' },
    { cat:'eshe', code:'CE101', t:'How to Study Effectively', by:'e-SHE Â· Ministry of Education', date:'March 7, 2025',
      img:'certs/eshe-ce101.jpg', url:'https://lms.courses.ethernet.edu.et/certificates/53b56d2ad9a7491985c373fe82935aae' },
    { cat:'eshe', code:'CE102', t:'How to Evaluate Resources', by:'e-SHE Â· Ministry of Education', date:'March 7, 2025',
      img:'certs/eshe-ce102.jpg', url:'https://lms.courses.ethernet.edu.et/certificates/9a58af789d1246f9a5d709d33d0bbb10' },
    { cat:'eshe', code:'CE104', t:'Set Goals to Manage Your Time', by:'e-SHE Â· Ministry of Education', date:'March 7, 2025',
      img:'certs/eshe-ce104.jpg', url:'https://lms.courses.ethernet.edu.et/certificates/453856879d8e4d249871df28799ddb09' },
    { cat:'eshe', code:'CE105', t:'Academic Integrity', by:'e-SHE Â· Ministry of Education', date:'March 7, 2025',
      img:'certs/eshe-ce105.jpg', url:'https://lms.courses.ethernet.edu.et/certificates/acec1f27945a45a1b6fd2234c14e787b' },
    { cat:'eshe', code:'CE106', t:'Keeping Yourself Safe Online', by:'e-SHE Â· Ministry of Education', date:'March 7, 2025',
      img:'certs/eshe-ce106.jpg', url:'https://lms.courses.ethernet.edu.et/certificates/d33fdfd09b3d4679ac232b28e5552503' },
    { cat:'eshe', code:'DS201', t:'Strategies for Successful Online Learning', by:'e-SHE Â· Ministry of Education', date:'March 7, 2025',
      img:'certs/eshe-ds201.jpg', url:'https://lms.courses.ethernet.edu.et/certificates/e3c606172f644b6f9521ba4079e755b2' }
  ]
};

