import profilePhoto from '../assets/profile.jpg';
import icstAboutLogo from '../assets/logos/icst-university-park-logo.png';
import sltcAboutLogo from '../assets/logos/sltc-research-university-logo.png';
import icstUniversityParkLogo from '../assets/certificates/icst-university-park-logo.png';
import lowCodeHackathonIllustration from '../assets/certificates/low-code-hackathon-illustration.jpg';
import cyberSecurityCertificate from '../assets/certificates/cyber-security-beginner-course.jpg';
import softwareTestingCertificate from '../assets/certificates/introduction-to-software-testing.jpg';
import chefDevopsCertificate from '../assets/certificates/getting-started-with-chef-in-devops.jpg';
import diplomaInEnglishCertificate from '../assets/certificates/diploma-in-english.jpg';
import gitGithubCertificate from '../assets/certificates/git-and-github-the-complete-start.jpg';

/**
 * Central portfolio configuration for M.T.F NIFRA.
 * Add your real email, GitHub, LinkedIn, project repo/live links,
 * and certificate image imports below when ready.
 */
export const portfolioData = {
  profile: {
    name: 'M.T.F NIFRA',
    heroName: 'M.T FATHIMA NIFRA',
    brandShort: 'NIFRA',
    roleTitles: [
      'Software Engineer',
      'Full Stack Developer',
      'Application Developer',
      'AI Integrator',
      'Data Analyst',
      'Data Scientist',
    ],
    heroIntro:
      "I am a passionate Software Developer driven by solving real-world problems through technology. I enjoy building innovative software solutions, exploring emerging technologies, and transforming creative ideas into practical applications. My goal is to develop intelligent, scalable, and future-ready solutions that create meaningful impact and shape tomorrow's digital world.",
    heroTagline: 'Think creatively. Build intelligently. Innovate continuously.',
    availability: 'Open to Software Engineering Internships & Remote Roles',
    photo: profilePhoto,
    photoAlt: 'Portrait photograph of M.T.F NIFRA',
    cvUrl: '/MTF_Nifra_CV.pdf',
    cvFileName: 'MTF_Nifra_CV.pdf',
    email: 'mtfnifra@gmail.com',
    githubUrl: 'https://github.com/fathima-nifra2025',
    linkedinUrl: 'https://www.linkedin.com/in/fathima-nifra-6a92a8319/',
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'What I Do' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'education', label: 'Education' },
    { id: 'awards', label: 'Awards' },
    { id: 'articles', label: 'Articles' },
  ],

  about: {
    headline: 'Building practical software with curiosity, discipline, and clean engineering.',
    paragraphs: [
      'I am pursuing a Bachelor of Applied Information Technology (BAIT) at ICST University Park, affiliated with SLTC Research University. Throughout my undergraduate journey, I have focused on turning core academic concepts into working web, mobile, and database-backed software applications.',
      'I am deeply interested in building practical software applications, solving real-world problems, and continuously improving my technical skills across Software Engineering, Full-Stack Web Development, Mobile App Development, and foundational Data Science.',
    ],
    universityDegree: {
      heading: 'University & Degree',
      degree: 'Bachelor of Applied Information Technology (BAIT)',
      institutions: [
        {
          id: 'icst-university-park',
          name: 'ICST University Park',
          label: 'ICST University Park',
          logo: icstAboutLogo,
          logoAlt: 'Official logo of ICST University Park',
        },
        {
          id: 'sltc-research-university',
          name: 'SLTC Research University',
          label: 'Affiliated with SLTC Research University',
          logo: sltcAboutLogo,
          logoAlt: 'Official logo of SLTC Research University',
        },
      ],
    },
    focusAreas: [
      {
        title: 'Academic Background',
        subtitle: 'ICST University Park · SLTC Research University',
        description:
          'Developing strong fundamentals in software engineering principles, database design, object-oriented programming, and web/mobile application development.',
        icon: 'GraduationCap',
      },
      {
        title: 'Problem-Solving Mindset',
        subtitle: 'Practical, User-Centered Systems',
        description:
          'Building everyday operational tools—from POS billing and attendance tracking to hospital workflows and accessible quiz apps.',
        icon: 'Target',
      },
      {
        title: 'Continuous Growth',
        subtitle: 'Software Engineering & Data Science',
        description:
          'Actively refining code quality in React, Flutter, PHP, Java, and Python while expanding foundational skills in data analytics and AI.',
        icon: 'Compass',
      },
    ],
  },

  services: [
    {
      title: 'Full-Stack Web Development',
      description:
        'Creating responsive, structured web applications using HTML, CSS, JavaScript, React, PHP, and relational MySQL backends.',
      icon: 'Globe',
      badge: 'Web & Backend',
    },
    {
      title: 'Mobile App Development',
      description:
        'Building cross-platform Android and iOS interfaces with Flutter and Dart backed by Firebase authentication and real-time storage.',
      icon: 'Smartphone',
      badge: 'Flutter & Dart',
    },
    {
      title: 'Database Management',
      description:
        'Designing normalized relational schemas, writing structured SQL queries in MySQL, and managing cloud document collections in Firebase.',
      icon: 'Database',
      badge: 'MySQL & Firebase',
    },
    {
      title: 'UI/UX Design',
      description:
        'Crafting clean, high-contrast interfaces with intuitive navigation, responsive layouts, and accessible visual hierarchy across devices.',
      icon: 'Layout',
      badge: 'Responsive UI',
    },
    {
      title: 'Software Development',
      description:
        'Applying object-oriented design and modular coding practices in Java and Python with disciplined version control via Git and GitHub.',
      icon: 'Code2',
      badge: 'Clean Architecture',
    },
    {
      title: 'Data Analytics & AI',
      description:
        'Learning and developing skills in Python data handling, exploratory analysis, and foundational artificial intelligence concepts.',
      icon: 'BrainCircuit',
      badge: 'Learning & Developing Skills',
    },
  ],

  projects: [
    {
      id: 'nipool-fashion-store',
      title: 'Nipool Fashion Store – Flutter & Firebase',
      category: 'Mobile App',
      description:
        'A mobile fashion retail application built with Flutter and Firebase, featuring product browsing, item categorization, cart management, and cloud-backed user data.',
      overview:
        'Nipool Fashion Store is a cross-platform mobile shopping application engineered with Flutter, Dart, and Firebase to provide a responsive boutique fashion browsing and cart workflow across Android and mobile devices.',
      problemStatement:
        'Small fashion boutiques often rely on social media posts or manual messaging for orders, lacking a dedicated mobile catalog where shoppers can browse categories, inspect product details, and persist cart selections.',
      objectives: [
        'Deliver a smooth mobile-first storefront for browsing categorized fashion collections.',
        'Persist user authentication and product/cart records in real time using Firebase.',
        'Separate Flutter presentation widgets from Firebase data services for maintainable Dart code.',
      ],
      role: 'Mobile Application Developer',
      contributions: [
        'Designed multi-screen Flutter UI views covering login, product listings, item details, cart, and profile.',
        'Integrated Firebase authentication and cloud Firestore data handling for catalog and cart workflows.',
        'Built typed Dart model classes and reusable responsive widget components.',
      ],
      image: '/images/projects/nipool-fashion-store.jpg',
      technologies: ['Flutter', 'Dart', 'Firebase'],
      githubUrl: 'https://github.com/fathima-nifra2025/nipool-fashion',
      liveUrl: '',
      highlights: [
        'Cross-platform Flutter mobile interface designed for smooth product discovery.',
        'Firebase integration for user authentication and real-time catalog/cart updates.',
        'Clean modular Dart structure separating UI widgets from data services.',
      ],
    },
    {
      id: 'kc-store-dress-shop-pos',
      title: 'KC Store Dress Shop POS',
      category: 'Software Systems',
      description:
        'A retail point-of-sale system tailored for a dress shop to streamline garment inventory tracking, billing calculations, and daily sales records.',
      overview:
        'KC Store Dress Shop POS is a desktop retail management and point-of-sale system built with Java and MySQL to help clothing retailers handle garment inventory lookups, itemized checkout billing, and daily sales reporting.',
      problemStatement:
        'Manual handwritten receipts and spreadsheet stock sheets slow down retail checkout counters and cause stock mismatches across apparel sizes and categories.',
      objectives: [
        'Automate itemized retail checkout calculations and receipt generation.',
        'Track garment inventory quantities by item and size inside a normalized MySQL database.',
        'Provide store operators with fast search and accurate daily sales summaries.',
      ],
      role: 'Software Systems Developer',
      contributions: [
        'Developed the Java point-of-sale billing screen, item lookup, and receipt workflow.',
        'Designed relational MySQL tables for clothing inventory, stock adjustments, and sales records.',
        'Implemented daily sales summary queries and validation checks for cashier accuracy.',
      ],
      image: '/images/projects/kc-store-pos.jpg',
      technologies: ['Java', 'MySQL'],
      githubUrl: 'https://github.com/fathima-nifra2025/KC-pos-systms',
      liveUrl: '',
      highlights: [
        'Structured billing and receipt generation for fast retail checkout.',
        'MySQL inventory tracking for sizes, stock levels, and daily sales summaries.',
        'Clean operator interface focused on accuracy and straightforward navigation.',
      ],
    },
    {
      id: 'course-registration-system',
      title: 'Course Registration Management System',
      category: 'Web Development',
      description:
        'An academic enrollment web platform enabling students to browse modules, submit course registrations, and track enrollment approvals.',
      overview:
        'The Course Registration Management System is a full-stack academic enrollment web application built with HTML, CSS, JavaScript, PHP, and MySQL connecting students, faculty members, and academic administrators.',
      problemStatement:
        'Manual or spreadsheet-based semester course registration creates timetable overlaps, duplicate module submissions, and delays in administrative enrollment tracking.',
      objectives: [
        'Allow students to browse course catalogs and submit semester module registrations online.',
        'Give faculty and administrators clear dashboards to monitor class lists and approval statuses.',
        'Maintain data consistency across student, module, and enrollment tables in MySQL.',
      ],
      role: 'Full-Stack Web Developer',
      contributions: [
        'Built responsive student, faculty, and administrative registration interfaces using HTML, CSS, and JavaScript.',
        'Implemented PHP server-side enrollment logic, form validation, and approval status workflows.',
        'Designed normalized MySQL schemas with foreign-key constraints linking students, courses, and enrollments.',
      ],
      image: '/images/projects/course-registration.jpg',
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      githubUrl: 'https://github.com/fathima-nifra2025/Course-Registration-Management-System',
      liveUrl: '',
      highlights: [
        'Relational MySQL tables connecting students, courses, and registration records.',
        'Server-side PHP handling for enrollment validation and schedule management.',
        'Responsive web dashboard tailored for both student and administrative workflows.',
      ],
    },
    {
      id: 'university-student-record-campus-route',
      title: 'University Student Record & Campus Route Management System',
      category: 'Software Systems',
      description:
        'Collaborative Java console application for Data Structures and Algorithms (CIT300) integrating student record management (Linked List, AVL/BST, Hashing) and Campus Graph Routes.',
      overview:
        'An integrated Java application built collaboratively for Data Structures and Algorithms (CIT300) combining classical in-memory data structures for student records with a graph-based campus navigation module.',
      problemStatement:
        'Managing dynamic university student records alongside multi-building campus pathfinding requires well-structured in-memory algorithms rather than slow linear scans.',
      objectives: [
        'Apply Linked Lists, Queues, Stacks, Hash Tables, and BST/AVL trees cleanly in modular Java packages.',
        'Model university buildings and walkways using graph structures for campus route traversal.',
        'Practice structured team software engineering with Git branching and pull requests.',
      ],
      role: 'Team Contributor — Campus Graph Routes Module (CIT300)',
      contributions: [
        'Designed and implemented the Campus Graph Routes module (src/graph/) for modeling campus locations and paths.',
        'Integrated navigation workflows cleanly with teammates’ student record modules.',
        'Collaborated across feature branches and pull requests via Git and GitHub.',
      ],
      image: '/images/projects/university-campus-routes.jpg',
      technologies: ['Java', 'DSA', 'Git', 'GitHub'],
      githubUrl:
        'https://github.com/jafeerabdullah/University-Student-Record-Campus-Route-Management-System',
      liveUrl: '',
      highlights: [
        'Implemented the Campus Graph Routes module (src/graph/) for campus location navigation.',
        'Integrated modular Linked List, Queue, Stack, Hash Table, and BST/AVL tree structures.',
        'Built collaboratively via structured Git branches and pull requests across team members.',
      ],
    },
    {
      id: 'student-attendance-system',
      title: 'Student Attendance Management System',
      category: 'Web Development',
      description:
        'A digital attendance tracking application built to record daily class participation, reduce manual paperwork, and review student attendance summaries.',
      overview:
        'The Student Attendance Management System is a database-driven academic web application developed with HTML, CSS, JavaScript, PHP, and MySQL to digitize class attendance marking and summary reporting.',
      problemStatement:
        'Paper roll-call sheets take up valuable lecture time and make compiling per-module attendance percentages slow and error-prone.',
      objectives: [
        'Enable fast session-by-session attendance marking grouped by course and student roster.',
        'Store persistent daily attendance entries in MySQL for reliable term-long tracking.',
        'Compute attendance percentages automatically to simplify participation monitoring.',
      ],
      role: 'Full-Stack Web Developer',
      contributions: [
        'Created clean class selection and attendance submission forms with HTML, CSS, and JavaScript.',
        'Built PHP backend endpoints and SQL queries for storing daily attendance and computing percentages.',
        'Added module and student filtering so records can be retrieved rapidly.',
      ],
      image: '/images/projects/student-attendance.jpg',
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      githubUrl: 'https://github.com/fathima-nifra2025',
      liveUrl: '',
      highlights: [
        'Quick session-based attendance marking with persistent MySQL storage.',
        'Automated attendance percentage summaries for monitoring participation.',
        'Organized course and student filtering for fast record retrieval.',
      ],
    },
    {
      id: 'hospital-management-system',
      title: 'Hospital Management System',
      category: 'Software Systems',
      description:
        'An integrated healthcare administration system designed to organize patient registration, doctor scheduling, appointments, and medical record tracking.',
      overview:
        'The Hospital Management System is a structured healthcare workflow application backed by relational database storage to coordinate patient intake, doctor schedules, appointments, and consultation records.',
      problemStatement:
        'Clinics handling paper files or disconnected spreadsheets risk double-booked doctor slots, delayed patient check-ins, and scattered treatment histories.',
      objectives: [
        'Centralize patient profiles, doctor rosters, and appointment bookings in one relational database.',
        'Minimize scheduling conflicts through structured appointment management workflows.',
        'Separate user interface screens cleanly from data-access modules for maintainability.',
      ],
      role: 'Software Systems Developer',
      contributions: [
        'Developed patient registration, physician directory, and appointment booking interfaces.',
        'Built relational SQL schemas linking patients, physicians, and scheduled visits.',
        'Implemented structured record lookup workflows to streamline front-desk administration.',
      ],
      image: '/images/projects/hospital-management.jpg',
      technologies: ['Java', 'MySQL'],
      githubUrl: 'https://github.com/fathima-nifra2025/Hospital-Mangemant-System-',
      liveUrl: '',
      highlights: [
        'Centralized patient, physician, and appointment record management in MySQL.',
        'Structured workflows helping reduce scheduling conflicts and data duplication.',
        'Object-oriented Java design separating data access from operational screens.',
      ],
    },
    {
      id: 'online-food-ordering-system',
      title: 'Online Food Ordering ERP System',
      category: 'Web Development',
      description:
        'A web-based food ordering platform allowing customers to browse menus, customize orders in a cart, and track order placement cleanly.',
      overview:
        'The Online Food Ordering ERP System is a full-stack Laravel & relational web application combining customer menu browsing, interactive cart management, and backend order processing workflows.',
      problemStatement:
        'Managing food orders manually across phone calls or walk-in tickets often causes missed customizations, calculation errors, and poor visibility between front-counter and kitchen teams.',
      objectives: [
        'Provide a responsive menu storefront with category filtering and dynamic cart totals.',
        'Persist customer orders and order statuses reliably for kitchen and operational oversight.',
        'Support smooth browsing and checkout flows across desktop and mobile devices.',
      ],
      role: 'Full-Stack Web Developer',
      contributions: [
        'Implemented category-filtered food menu views and interactive cart calculations.',
        'Developed backend order persistence, demo user flows, and order status handling.',
        'Styled responsive customer and order management screens for multi-device usability.',
      ],
      image: '/images/projects/online-food-ordering.jpg',
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      githubUrl: 'https://github.com/fathima-nifra2025/-Online-food-ordering-ERP-systems-',
      liveUrl: '',
      highlights: [
        'Interactive menu browsing with category filtering and dynamic cart totals.',
        'Backend order persistence with PHP and MySQL for customer and kitchen views.',
        'Mobile-friendly responsive layout for seamless ordering on phones and desktops.',
      ],
    },
    {
      id: 'mental-health-awareness-quiz',
      title: 'Mental Health Awareness Quiz Application',
      category: 'Web Development',
      description:
        'An interactive quiz and awareness application encouraging mental health reflection through guided questions, supportive feedback, and accessible UI.',
      overview:
        'The Mental Health Awareness Quiz Application is an interactive React web application built to foster wellbeing reflection through calm typography, progressive quiz steps, and constructive educational summaries.',
      problemStatement:
        'Many users hesitate to engage with mental wellbeing resources when presented with dense text walls rather than approachable, guided self-reflection tools.',
      objectives: [
        'Deliver a calming, stigma-free interactive quiz flow with clear step progress.',
        'Provide thoughtful, supportive guidance notes after quiz completion.',
        'Build modular React state management and responsive accessible CSS styling.',
      ],
      role: 'Frontend Web Developer',
      contributions: [
        'Implemented stateful multi-step quiz transitions and progress indicator components in React.',
        'Crafted a gentle, readable layout using custom responsive CSS and accessible contrast.',
        'Built instant reflection result summaries highlighting helpful wellbeing habits.',
      ],
      image: '/images/projects/mental-health-quiz.jpg',
      technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
      githubUrl: '',
      liveUrl: '',
      highlights: [
        'Step-by-step interactive quiz flow with clear progress indicators.',
        'Thoughtful, calming visual hierarchy built with responsive CSS components.',
        'Instant feedback summaries promoting mental wellbeing awareness.',
      ],
    },
    {
      id: 'staynest-room-booking',
      title: 'StayNest – Room Booking Website',
      category: 'Web Development',
      description:
        'A modern room booking website designed to help users explore available rooms and manage their booking experience.',
      overview:
        'StayNest is a responsive multi-page hotel room booking website deployed on Vercel, enabling travelers to explore room categories—from Deluxe Ocean Rooms and Executive City Rooms to Family Garden Suites—compare nightly pricing, view individual room pages, and manage bookings cleanly.',
      problemStatement:
        'Hospitality guests frequently face cluttered booking interfaces that obscure nightly rates, room options, and clear paths to room details or reservation pages.',
      objectives: [
        'Showcase accommodation tiers clearly with clean cards, nightly pricing, and visual highlights.',
        'Provide dedicated individual room detail pages alongside dedicated Booking and Contact views.',
        'Ensure lightweight, responsive navigation across desktop and mobile browsers via Vercel hosting.',
      ],
      role: 'Web Developer & UI Designer',
      contributions: [
        'Built semantic HTML pages and cohesive CSS styling across Home, Rooms catalog, 13 individual room detail views, Booking, and Contact pages.',
        'Added responsive mobile menu toggle scripting with vanilla JavaScript for clean phone navigation.',
        'Published and verified the production deployment on Vercel at stay-nest-room-booking.vercel.app.',
      ],
      image: '/images/projects/staynest-room-booking.jpg',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      githubUrl: 'https://github.com/fathima-nifra2025/StayNest-room-Booking-',
      liveUrl: 'https://stay-nest-room-booking.vercel.app/',
      highlights: [
        'Browse deluxe rooms, family suites, and luxury accommodation options with clear pricing.',
        'Dedicated room detail pages showcasing amenities, ratings, and stay highlights.',
        'Multi-page booking and contact navigation built with responsive HTML, CSS, and JavaScript.',
      ],
    },
    {
      id: 'meditrack-pharmacy-erp',
      title: 'MediTrack – Pharmacy ERP System',
      category: 'Full-Stack Web Development',
      description:
        'A full-stack Laravel pharmacy ERP and small pharmacy management system featuring medicine inventory & expiry tracking, supplier purchase orders, point-of-sale billing, invoicing, and daily reports with role-based access.',
      overview:
        'MediTrack is a full-stack Laravel ERP system tailored for small pharmacies to coordinate medicine stock control, supplier purchase orders, POS sales checkout, invoicing, and operational reporting under role-based authentication.',
      problemStatement:
        'Small pharmacies managing stock manually struggle to spot expiring batches early, reconcile supplier purchase orders, and process rapid point-of-sale invoices accurately.',
      objectives: [
        'Enforce role-based permissions separating Admin, Pharmacist, and Cashier workflows.',
        'Automate low-stock, stock-status, expiry, daily sales, and purchase history reporting.',
        'Deliver a unified Laravel Blade & Tailwind CSS interface for inventory and POS checkout.',
      ],
      role: 'Full-Stack Web Developer',
      contributions: [
        'Structured Laravel routes, controllers, and role middleware for Admin, Pharmacist, and Cashier access.',
        'Built relational database migrations and CRUD operations for medicines, suppliers, purchase orders, and itemized sales.',
        'Implemented fast POS medicine search, checkout billing, printable invoices, and operational reports with Blade and Tailwind CSS.',
      ],
      image: '/images/projects/meditrack-pharmacy-erp.jpg',
      technologies: ['PHP', 'Laravel', 'Blade', 'Tailwind CSS', 'JavaScript', 'SQLite'],
      githubUrl: 'https://github.com/fathima-nifra2025/MediTrack-Pharmacy-ERP-System',
      liveUrl: '',
      highlights: [
        'Role-based access control separating Admin, Pharmacist, and Cashier workflows across dashboard, inventory, and POS routes.',
        'Medicine catalog, supplier directory, and purchase order tracking with automated low-stock and expiry alert reports.',
        'Fast POS medicine search, checkout sales billing, and printable sales invoices built with Laravel, Blade, and Tailwind CSS.',
      ],
    },
  ],

  skills: [
    { name: 'HTML', category: 'Frontend', level: 95, status: 'Advanced', icon: 'FileCode2' },
    { name: 'CSS', category: 'Frontend', level: 92, status: 'Advanced', icon: 'Palette' },
    { name: 'JavaScript', category: 'Frontend', level: 90, status: 'Advanced', icon: 'Braces' },
    { name: 'React', category: 'Frontend', level: 88, status: 'Advanced', icon: 'Layers' },
    { name: 'PHP', category: 'Backend', level: 88, status: 'Advanced', icon: 'Server' },
    { name: 'MySQL', category: 'Database', level: 90, status: 'Advanced', icon: 'Database' },
    { name: 'Python', category: 'Backend & Data', level: 86, status: 'Advanced', icon: 'Terminal' },
    { name: 'Java', category: 'Backend', level: 86, status: 'Advanced', icon: 'Coffee' },
    { name: 'Flutter', category: 'Mobile', level: 90, status: 'Advanced', icon: 'Smartphone' },
    { name: 'Dart', category: 'Mobile', level: 88, status: 'Advanced', icon: 'Zap' },
    { name: 'Firebase', category: 'Database', level: 87, status: 'Advanced', icon: 'Flame' },
    { name: 'Data Visualization', category: 'Data & Analytics', level: 88, status: 'Advanced', icon: 'BarChart3' },
    { name: 'Git', category: 'Tools & VCS', level: 90, status: 'Advanced', icon: 'GitBranch' },
    { name: 'GitHub', category: 'Tools & VCS', level: 92, status: 'Advanced', icon: 'Github' },
  ],

  education: [
    {
      degree: 'Bachelor of Applied Information Technology (BAIT)',
      institution: 'ICST University Park',
      affiliation: 'Affiliated with SLTC Research University',
      status: 'Final-Year Undergraduate',
      description:
        'Focused on Software Engineering, Web & Mobile Application Development, Relational Databases, and foundational Data Science through academic projects and applied IT coursework.',
    },
    {
      degree: 'Diploma in English & IT',
      institution: 'Vidura English & IT Academy',
      affiliation: 'Language & Computing Foundation',
      status: 'Completed',
      description:
        'Strengthened professional English communication, technical writing, and core Information Technology fundamentals supporting collaborative software engineering.',
    },
  ],

  /**
   * Verified ICST participation events & course certifications.
   */
  certificates: [
    {
      id: 'free-ai-workshop-icst',
      entryType: 'event',
      title: 'Free AI Workshop & Career Guidance Session',
      event: 'Free AI Workshop & Career Guidance Session',
      issuer: 'International Campus of Science and Technology (ICST)',
      organizer: 'International Campus of Science and Technology (ICST)',
      location: 'ICST University Park',
      category: 'Workshop & Seminar Participation',
      status: 'PARTICIPATED',
      achievement: 'Participated',
      icon: 'Sparkles',
      image: icstUniversityParkLogo,
      imageAlt:
        'International Campus of Science and Technology (ICST) logo for Free AI Workshop & Career Guidance Session',
      imageFit: 'contain',
      certificateAvailable: false,
      certificateUnavailableMessage:
        'No original certificate has been uploaded yet for the Free AI Workshop & Career Guidance Session at ICST University Park.',
      description:
        'Participated in the Free AI Workshop & Career Guidance Session organized at ICST University Park.',
    },
    {
      id: 'low-code-no-code-hackathon-icst',
      entryType: 'event',
      title: 'Low-Code / No-Code Hackathon',
      event: 'Low-Code / No-Code Hackathon',
      issuer: 'International Campus of Science and Technology (ICST)',
      organizer: 'International Campus of Science and Technology (ICST)',
      category: 'Technical Event',
      status: 'PARTICIPATED',
      achievement: 'Participated',
      icon: 'Cpu',
      image: lowCodeHackathonIllustration,
      imageAlt:
        'Illustrative graphic for the Low-Code / No-Code Hackathon at ICST (not an authentic event photograph)',
      imageFit: 'cover',
      imageBadge: 'Illustrative Event Image',
      imageNotice:
        'Illustrative event image representing visual workflow building—not an authentic event photograph.',
      isIllustrative: true,
      certificateAvailable: false,
      certificateUnavailableMessage:
        'No original certificate has been uploaded yet for the Low-Code / No-Code Hackathon organized by ICST University Park.',
      description:
        'Participated in the Low-Code / No-Code Hackathon organized by ICST University Park.',
    },
    {
      id: 'cyber-security-beginner-course-2026',
      title: 'Cyber Security Beginner Course',
      courseName: 'Cyber Security Beginner Course',
      recipientName: 'Fathima Nifra',
      issuer: 'Simplilearn SkillUP',
      year: '2026',
      date: '2026',
      issueDate: '18 December 2026',
      certificateCode: '11179372',
      category: 'Course Certification',
      status: 'Completed',
      image: cyberSecurityCertificate,
      imageAlt:
        'Simplilearn SkillUP Certificate of Completion awarded to Fathima Nifra for Cyber Security Beginner Course on 18 December 2026 (Certificate code: 11179372)',
      imageFit: 'document',
      actionLabel: 'View Certificate',
      description:
        'Completed the Cyber Security Beginner Course online certification, covering core cybersecurity concepts and digital safety fundamentals.',
    },
    {
      id: 'introduction-to-software-testing-2026',
      title: 'Introduction to Software Testing',
      courseName: 'Introduction to Software Testing',
      recipientName: 'Fathima Nifra',
      issuer: 'Simplilearn SkillUP',
      category: 'Software Testing',
      level: 'Beginner',
      year: '2026',
      date: '2026',
      issueDate: '18 December 2026',
      certificateCode: '11179636',
      status: 'Completed',
      icon: 'Bug',
      image: softwareTestingCertificate,
      imageAlt:
        'Simplilearn SkillUP Certificate of Completion awarded to Fathima Nifra for Introduction to Software Testing on 18 December 2026 (Certificate code: 11179636)',
      imageFit: 'document',
      actionLabel: 'View Certificate',
      description:
        'Completed the Beginner-level Introduction to Software Testing online course from Simplilearn SkillUP.',
    },
    {
      id: 'getting-started-with-chef-in-devops-2026',
      title: 'Getting Started with Chef in DevOps',
      courseName: 'Getting Started with Chef in DevOps',
      recipientName: 'Fathima Nifra',
      issuer: 'Simplilearn SkillUP',
      category: 'DevOps Engineering',
      year: '2026',
      date: '2026',
      issueDate: '18 December 2026',
      certificateCode: '11180664',
      status: 'Completed',
      icon: 'ServerCog',
      image: chefDevopsCertificate,
      imageAlt:
        'Simplilearn SkillUP Certificate of Completion awarded to Fathima Nifra for Getting Started with Chef in DevOps on 18 December 2026 (Certificate code: 11180664)',
      imageFit: 'document',
      actionLabel: 'View Certificate',
      description:
        'Completed the Getting Started with Chef in DevOps online course from Simplilearn SkillUP.',
    },
    {
      id: 'diploma-in-english-vidura-2023',
      title: 'Diploma in English',
      courseName: 'Diploma in Spoken English Course',
      recipientName: 'M.T.F. Nifra',
      issuer: 'Vidura English Academy',
      category: 'Academic Diploma',
      year: '2023',
      date: '2023',
      issueDate: '06.06.2023 – 11.11.2023',
      status: 'Completed',
      icon: 'GraduationCap',
      image: diplomaInEnglishCertificate,
      imageAlt:
        'Vidura Faculty of English Diploma in Spoken English Course certificate awarded to M.T.F. Nifra (06.06.2023 – 11.11.2023)',
      imageFit: 'document',
      actionLabel: 'View Certificate',
      description:
        'Successfully completed the 4-month Diploma in Spoken English Course at Vidura Faculty of English covering Speaking, Reading, Writing, and Constructive Knowledge of Grammar.',
    },
    {
      id: 'git-and-github-the-complete-start-2026',
      title: 'Git and GitHub: The Complete Start',
      courseName: 'Git and GitHub: The Complete Start',
      recipientName: 'Fathima Nifra',
      issuer: 'LearnzConnect',
      category: 'Version Control',
      year: '2026',
      date: '2026',
      issueDate: 'December 26, 2026',
      certificateCode: '348ec7da-4615-4483-8f4d-8ee53488785d',
      status: 'Completed',
      icon: 'GitBranch',
      cardTheme: 'purple-pink',
      openImageInNewTab: true,
      image: gitGithubCertificate,
      imageAlt:
        'LearnzConnect Certificate of Completion awarded to Fathima Nifra for Git and GitHub: The Complete Start issued on Dec 26, 2026 (Certificate ID: 348ec7da-4615-4483-8f4d-8ee53488785d)',
      imageFit: 'document',
      actionLabel: 'View Certificate',
      description:
        'Successfully completed the Git and GitHub: The Complete Start online learning program by LearnzConnect.',
    },
  ],

  articles: [
    {
      id: 'learning-flutter-firebase',
      topic: 'Learning Log · Mobile',
      readTime: '4 min read',
      date: 'BAIT Study Note',
      title: 'Lessons Learned Building Nipool Fashion Store with Flutter & Firebase',
      excerpt:
        'Reflections on structuring Flutter screens, handling asynchronous Firebase queries, and designing mobile-first layouts as an undergraduate developer.',
      paragraphs: [
        'Building Nipool Fashion Store with Flutter and Firebase helped bridge the gap between classroom programming exercises and real mobile application architecture.',
        'One of the most valuable lessons was separating widget presentation from Firebase service calls so state changes remain predictable and easier to debug.',
        'Working with Dart strongly reinforced clean data modeling—turning raw Firestore documents into typed product and cart objects made the UI significantly more reliable.',
      ],
      codeSnippet: `// Example Dart model pattern practiced during project work\nclass ProductItem {\n  final String id;\n  final String title;\n  final double price;\n  ProductItem({required this.id, required this.title, required this.price});\n}`,
    },
    {
      id: 'mysql-php-systems',
      topic: 'Tutorial · Databases',
      readTime: '5 min read',
      date: 'BAIT Study Note',
      title: 'Designing Normalized MySQL Tables for Student & Hospital Systems',
      excerpt:
        'Practical takeaways from building Course Registration, Attendance, and Hospital Management workflows using relational MySQL schemas.',
      paragraphs: [
        'Across projects like Course Registration, Student Attendance, and Hospital Management, clear database design consistently proved to be the foundation of clean application code.',
        'Separating entities into normalized tables with explicit primary and foreign keys prevents redundant updates and keeps attendance or registration queries straightforward.',
        'Pairing structured SQL schemas with prepared queries in PHP or Java also encourages safer input validation habits from day one.',
      ],
      codeSnippet: `-- Example foreign key relationship in MySQL\nCREATE TABLE enrollments (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  student_id INT NOT NULL,\n  course_id INT NOT NULL,\n  FOREIGN KEY (student_id) REFERENCES students(id)\n);`,
    },
    {
      id: 'exploring-data-science-python',
      topic: 'Learning Journey · Data & AI',
      readTime: '3 min read',
      date: 'Ongoing Learning',
      title: 'Growing Into Data Analytics & AI Alongside Software Engineering',
      excerpt:
        'How I am pairing core full-stack development fundamentals with Python practice to build a solid foundation in Data Science.',
      paragraphs: [
        'As a final-year BAIT undergraduate, my primary hands-on experience comes from web, mobile, and management systems—while Data Science and AI represent an exciting area where I am actively building skills.',
        'Focusing on Python fundamentals, clean data structures, and SQL querying creates a natural bridge between software engineering and data analytics.',
        'My goal is to continue learning step by step through structured exercises, small practical datasets, and disciplined code review.',
      ],
      codeSnippet: `# Practicing Python data aggregation fundamentals\nscores = [78, 84, 91, 69]\naverage = sum(scores) / len(scores)\nprint(f"Cohort average: {average:.1f}")`,
    },
  ],
};
