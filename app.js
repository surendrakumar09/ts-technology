/* ==========================================================================
   TS SOFTWARE SOLUTIONS - APPLICATION LOGIC
   Location: Ramnagar, Ananthapur, Andhra Pradesh
   ========================================================================== */

// Course Database for Dynamic Course Details Page
const COURSE_DATABASE = {
    'python-full-stack': {
        title: 'Python Full Stack Development',
        category: 'Development',
        duration: '60 Days',
        badge: 'Top Choice',
        description: 'Comprehensive Python Full Stack program covering Core & Advanced Python, Django / FastAPI, REST APIs, ReactJS frontend, PostgreSQL, and Cloud Deployment.',
        whoShouldJoin: 'B.Tech, Degree, MCA graduates, and non-IT professionals wanting to transition into software development.',
        prerequisites: 'Basic computer operation & fundamental logic. No prior coding experience required.',
        technologies: ['Python 3', 'Django', 'ReactJS', 'HTML5 & CSS3', 'JavaScript ES6+', 'PostgreSQL', 'Git & GitHub', 'REST APIs'],
        careerRoles: ['Python Full Stack Developer', 'Backend Developer', 'Software Engineer', 'Web Application Developer'],
        modules: [
            { title: 'Module 1: Programming Fundamentals & Python Core', content: 'Syntax, Data Types, Control Structures, Functions, Modules, OOPs Concepts, Exception Handling, File I/O.' },
            { title: 'Module 2: Frontend Engineering with HTML, CSS & ReactJS', content: 'DOM Manipulation, Responsive Design, CSS Grid/Flexbox, JavaScript Promises/Async, React Components, State, Hooks, Props & Router.' },
            { title: 'Module 3: Python Web Framework (Django / FastAPI)', content: 'MVT Architecture, Django ORM, Models, Views, Templates, Authentication, Admin Panel, Database Migrations.' },
            { title: 'Module 4: Database Management & RESTful APIs', content: 'Relational Database SQL Queries, Joins, PostgreSQL Integration, Django REST Framework (DRF), Postman API Testing.' },
            { title: 'Module 5: Capstone Project & Cloud Deployment', content: 'Building a live full-stack corporate web application, version control with Git, deploying to Vercel/Render, CI/CD basics.' }
        ],
        faqs: [
            { q: 'Can non-CS students join Python Full Stack?', a: 'Yes! We start from absolute zero basics and progress to advanced corporate level development.' },
            { q: 'What is the placement support process?', a: 'You receive 1-on-1 resume preparation, mock interviews with IT leads, and unlimited drive invites in Ananthapur, Hyderabad, and Bangalore.' }
        ]
    },
    'java-full-stack': {
        title: 'Java Full Stack Development',
        category: 'Development',
        duration: '60 Days',
        badge: 'Enterprise Leader',
        description: 'Master Java 17, Spring Boot microservices, Hibernate ORM, Angular / React frontend, MySQL, Maven, and JUnit testing.',
        whoShouldJoin: 'Engineers, freshers, and job seekers aiming for corporate MNC roles at TCS, Wipro, Infosys, and Capgemini.',
        prerequisites: 'Logical reasoning and enthusiasm to code. We cover Java from ground zero.',
        technologies: ['Core Java 17', 'Spring Boot', 'Hibernate', 'Spring Security', 'React / Angular', 'MySQL', 'Maven', 'REST Web Services'],
        careerRoles: ['Java Full Stack Developer', 'Java Software Engineer', 'Backend Microservices Developer'],
        modules: [
            { title: 'Module 1: Core & Advanced Java Programming', content: 'OOPs Principles, Collections Framework, Multithreading, Streams API, Lambda Expressions, Exception Handling.' },
            { title: 'Module 2: Frontend Web Development', content: 'HTML5, CSS3, JavaScript ES6+, React Hooks, Component State Management, Axios API Calls.' },
            { title: 'Module 3: Database & ORM with Hibernate', content: 'Relational Database Schema, SQL Joins, Indexing, Hibernate Entity Mapping, JPA Repositories.' },
            { title: 'Module 4: Enterprise Spring Boot & Microservices', content: 'Dependency Injection, Spring MVC, REST APIs, Microservices Architecture, JWT Authentication, Spring Data JPA.' },
            { title: 'Module 5: Testing, Build Tools & Live Deployment', content: 'JUnit 5, Mockito, Maven Build System, Git, Docker Containers, AWS Deployment.' }
        ],
        faqs: [
            { q: 'Is Java still in high demand?', a: 'Java remains the #1 enterprise language used by 85% of Fortune 500 tech companies.' }
        ]
    },
    'full-stack-development': {
        title: 'Full Stack Development (MERN)',
        category: 'Development',
        duration: '60 Days',
        badge: 'Fast-Track',
        description: 'Become a MERN Stack developer (MongoDB, Express.js, React.js, Node.js) with real-world project portfolios.',
        whoShouldJoin: 'Anyone interested in building modern web & mobile applications.',
        prerequisites: 'Basic computer skills.',
        technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JavaScript ES6+', 'TailwindCSS', 'Git'],
        careerRoles: ['MERN Stack Developer', 'Frontend Developer', 'Node.js Engineer', 'Full Stack Consultant'],
        modules: [
            { title: 'Module 1: Modern JavaScript & HTML/CSS', content: 'ES6+ Features, Async/Await, Array Methods, Responsive Web Layouts.' },
            { title: 'Module 2: Single Page Applications with React', content: 'JSX, State Management, Redux Toolkit, React Router, Custom Hooks.' },
            { title: 'Module 3: Backend Server with Node.js & Express', content: 'Event Loop, Express Routing, Middleware, JWT Security, File Uploads.' },
            { title: 'Module 4: NoSQL Databases with MongoDB', content: 'Document Schemas, Mongoose ODM, Aggregations, Indexing.' },
            { title: 'Module 5: Full Stack Integration & Deployment', content: 'Connecting MERN Stack, Vercel/Netlify Front-end, Render Back-end Deployment.' }
        ],
        faqs: [
            { q: 'How fast can I get a job with MERN?', a: 'MERN stack developers are heavily hired by tech startups and product companies within 30-60 days.' }
        ]
    },
    'data-science-ai': {
        title: 'Data Science & AI',
        category: 'Data & AI',
        duration: '60 Days',
        badge: 'High Salary',
        description: 'Transform data into predictive insights using Python, Statistics, Machine Learning algorithms, Deep Learning, SQL, and Power BI.',
        whoShouldJoin: 'Math/Stats graduates, Engineers, Analysts, and tech enthusiasts.',
        prerequisites: 'Basic mathematics & analytical mindset.',
        technologies: ['Python', 'Pandas & NumPy', 'Scikit-Learn', 'TensorFlow', 'SQL', 'PowerBI', 'Machine Learning'],
        careerRoles: ['Data Scientist', 'Machine Learning Engineer', 'Data Analyst', 'AI Specialist'],
        modules: [
            { title: 'Module 1: Python for Data Analysis', content: 'Python Syntax, Pandas Series/DataFrames, NumPy Arrays, Data Cleaning.' },
            { title: 'Module 2: Applied Statistics & Exploratory Analysis', content: 'Descriptive & Inferential Stats, Probability Distributions, Hypothesis Testing, Matplotlib/Seaborn.' },
            { title: 'Module 3: Machine Learning Algorithms', content: 'Supervised vs Unsupervised Learning, Regression, Classification, Decision Trees, Random Forests, Clustering.' },
            { title: 'Module 4: Deep Learning & Neural Networks', content: 'Artificial Neural Networks (ANN), Convolutional Neural Networks (CNN), TensorFlow/Keras basics.' },
            { title: 'Module 5: Business Intelligence & Power BI', content: 'Building Dashboards, DAX queries, SQL Data Pipelines, End-to-End Capstone Project.' }
        ],
        faqs: [
            { q: 'Do I need a PhD for Data Science?', a: 'No! Industry skills in Python, SQL, ML and project portfolio are what IT recruiters evaluate.' }
        ]
    },
    'software-testing': {
        title: 'Software Testing (Manual & Automation)',
        category: 'Testing',
        duration: '45 Days',
        badge: 'Fast Placement',
        description: 'Comprehensive Software QA Bootcamp covering Manual Testing, Core Java, Selenium WebDriver, Postman API Testing, TestNG & Jira.',
        whoShouldJoin: 'Any graduate seeking an easy entry path into IT with high job security.',
        prerequisites: 'Basic computer usage. Zero coding background required.',
        technologies: ['Selenium WebDriver', 'Java', 'Postman', 'Jira', 'TestNG', 'Cucumber BDD', 'Manual QA'],
        careerRoles: ['QA Automation Engineer', 'Manual Test Engineer', 'API Tester', 'SDET'],
        modules: [
            { title: 'Module 1: Manual Testing Fundamentals & SDLC', content: 'STLC, Agile Methodology, Test Case Writing, Defect Lifecycle, Jira Management.' },
            { title: 'Module 2: Core Java for Testers', content: 'Java Data Types, Conditionals, Loops, OOPs Concepts for Automation.' },
            { title: 'Module 3: Automation Testing with Selenium WebDriver', content: 'Locators (XPath, CSS), WebDriver Commands, Handling Alerts, Windows, Frames, Synchronization.' },
            { title: 'Module 4: Framework Design (TestNG & Page Object Model)', content: 'TestNG Annotations, Assertions, Data-driven Framework, POM Architecture, Extent Reports.' },
            { title: 'Module 5: API Testing with Postman & RestAssured', content: 'HTTP Methods (GET, POST, PUT, DELETE), Status Codes, Postman Collections, API Automation.' }
        ],
        faqs: [
            { q: 'Is Software Testing suitable for non-coders?', a: 'Yes! It is the most popular gateway for non-IT students to enter software companies.' }
        ]
    },
    'cloud-computing': {
        title: 'Cloud Computing & AWS DevOps',
        category: 'Cloud',
        duration: '60 Days',
        badge: 'Trending Cloud',
        description: 'Architect scalable infrastructure on Amazon Web Services (AWS), Docker, Kubernetes, Terraform, and CI/CD pipelines.',
        whoShouldJoin: 'IT Professionals, System Administrators, Computer Science Graduates.',
        prerequisites: 'Basic Linux commands knowledge recommended.',
        technologies: ['AWS EC2 / S3', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins CI/CD', 'Linux Shell'],
        careerRoles: ['Cloud Engineer', 'AWS SysOps Admin', 'DevOps Specialist', 'Infrastructure Engineer'],
        modules: [
            { title: 'Module 1: Linux Fundamentals & Cloud Basics', content: 'Linux Administration, Shell Scripting, Cloud Computing Models (IaaS, PaaS, SaaS).' },
            { title: 'Module 2: AWS Core Services Mastery', content: 'EC2 Compute, S3 Storage, VPC Networking, IAM Security, RDS Databases, Route53.' },
            { title: 'Module 3: Containerization with Docker & Kubernetes', content: 'Dockerfiles, Container Images, Docker Compose, Kubernetes Pods, Services, Deployments.' },
            { title: 'Module 4: Infrastructure as Code (Terraform) & CI/CD', content: 'Automating Provisioning with Terraform, Jenkins Build Pipelines, GitHub Actions.' },
            { title: 'Module 5: Cloud Security & Real Architecture Project', content: 'Monitoring CloudWatch, Auto Scaling, High Availability Multi-Region Setup.' }
        ],
        faqs: [
            { q: 'Are AWS certifications included?', a: 'We prepare you thoroughly to clear the AWS Certified Solutions Architect Associate exam.' }
        ]
    },
    'cyber-security': {
        title: 'Cyber Security & Ethical Hacking',
        category: 'Cyber Security',
        duration: '60 Days',
        badge: 'High Security',
        description: 'Learn Ethical Hacking, Network Security, Penetration Testing, Wireshark, Metasploit, Web Application Security & SOC Analysis.',
        whoShouldJoin: 'Students interested in network security, ethical hacking, and cyber defense.',
        prerequisites: 'Understanding of basic computer networking.',
        technologies: ['Kali Linux', 'Wireshark', 'Burp Suite', 'Metasploit', 'Nmap', 'Network Security'],
        careerRoles: ['Ethical Hacker', 'Cyber Security Analyst', 'SOC Analyst', 'Penetration Tester'],
        modules: [
            { title: 'Module 1: Computer Networking & Linux Basics', content: 'OSI Model, TCP/IP, Subnetting, Firewalls, Kali Linux Tools & Architecture.' },
            { title: 'Module 2: Information Gathering & Vulnerability Scanning', content: 'OSINT Footprinting, Nmap Port Scanning, Nessus Vulnerability Assessments.' },
            { title: 'Module 3: Web Application Penetration Testing', content: 'OWASP Top 10 Vulnerabilities (SQL Injection, XSS, CSRF), Burp Suite Proxy.' },
            { title: 'Module 4: Network Hacking & Exploitation', content: 'Wireshark Packet Analysis, Metasploit Framework, Password Cracking, Wireless Hacking.' },
            { title: 'Module 5: Incident Response & SOC Monitoring', content: 'SIEM Log Analysis, Defense Strategies, Report Writing, Security Certification Prep.' }
        ],
        faqs: [
            { q: 'Is Ethical Hacking legal?', a: 'Yes! Ethical hacking is authorized security testing performed by companies to defend against malicious hackers.' }
        ]
    },
    'web-development': {
        title: 'Web Development',
        category: 'Development',
        duration: '45 Days',
        badge: 'Beginner Friendly',
        description: 'Build responsive modern websites and web applications using HTML5, CSS3, JavaScript ES6+, Flexbox, Grid, APIs, and Git.',
        whoShouldJoin: 'Beginners, students, and non-coders looking for a fast-track entry into frontend web creation.',
        prerequisites: 'Basic computer operation and eagerness to design web interfaces.',
        technologies: ['HTML5', 'CSS3', 'JavaScript ES6+', 'Flexbox & CSS Grid', 'Git & GitHub', 'REST APIs', 'Bootstrap / Tailwind'],
        careerRoles: ['Frontend Web Developer', 'Web Interface Designer', 'UI Developer'],
        modules: [
            { title: 'Module 1: HTML5 & Semantic Web Structure', content: 'Tags, Elements, Forms, Semantic Layouts, Accessibility, SEO Basics.' },
            { title: 'Module 2: CSS3 Styling & Responsive Layouts', content: 'Selectors, Box Model, Flexbox, CSS Grid, Media Queries, Keyframe Animations.' },
            { title: 'Module 3: JavaScript ES6+ & Interactive UI', content: 'Variables, DOM Manipulation, Event Listeners, Fetch API, Async/Await.' },
            { title: 'Module 4: Version Control & Project Hosting', content: 'Git Commands, Repositories, Branching, GitHub Pages Deployment.' }
        ],
        faqs: [
            { q: 'Can I learn Web Development without math?', a: 'Yes! Web Development focuses on visual layout, user experience, and logical scripts without heavy mathematics.' }
        ]
    },
    'digital-marketing': {
        title: 'Digital Marketing & AI Strategy',
        category: 'Marketing',
        duration: '30 Days',
        badge: 'High Growth',
        description: 'Master Search Engine Optimization (SEO), Social Media Marketing (SMM), Google Ads, Content Strategy, Analytics, and AI-assisted marketing tools.',
        whoShouldJoin: 'Graduates, entrepreneurs, freelancers, business owners, and marketing job seekers.',
        prerequisites: 'Basic web browsing knowledge.',
        technologies: ['SEO (On/Off Page)', 'Google Ads', 'Meta Ads Manager', 'Google Analytics 4', 'Content Strategy', 'ChatGPT for Marketing'],
        careerRoles: ['Digital Marketing Specialist', 'SEO Executive', 'Social Media Manager', 'PPC Analyst'],
        modules: [
            { title: 'Module 1: Search Engine Optimization (SEO)', content: 'Keyword Research, On-Page Optimization, Technical SEO, Backlink Strategies.' },
            { title: 'Module 2: Social Media Marketing & Branding', content: 'Content Calendars, Instagram/LinkedIn Growth, Community Engagement.' },
            { title: 'Module 3: Paid Advertising (Google & Meta Ads)', content: 'Campaign Setup, Targeting, Bidding Strategies, Conversion Tracking.' },
            { title: 'Module 4: Analytics & AI Automation', content: 'GA4 Dashboards, Performance Metrics, AI Content Generation Tools.' }
        ],
        faqs: [
            { q: 'Is coding required for Digital Marketing?', a: 'No coding is required! Digital Marketing focuses on analytical strategy, content creation, and campaign execution.' }
        ]
    },
    'ai-ml': {
        title: 'Artificial Intelligence & Machine Learning',
        category: 'Data & AI',
        duration: '60 Days',
        badge: 'Next-Gen Tech',
        description: 'Master Supervised & Unsupervised Machine Learning algorithms, Neural Networks, Model Evaluation, AI Concepts, and practical Python implementations.',
        whoShouldJoin: 'Engineers, Data Analysts, and developers wanting to build AI applications.',
        prerequisites: 'Python basics and fundamental algebra/statistics knowledge.',
        technologies: ['Python', 'Scikit-Learn', 'TensorFlow', 'Keras', 'OpenCV', 'NLTK', 'Jupyter Notebooks'],
        careerRoles: ['AI Engineer', 'Machine Learning Specialist', 'NLP Developer', 'Computer Vision Trainee'],
        modules: [
            { title: 'Module 1: Python & Applied Mathematics for AI', content: 'Linear Algebra, Calculus Basics, Probability, NumPy & Pandas Vectors.' },
            { title: 'Module 2: Supervised Machine Learning', content: 'Linear Regression, Logistic Regression, Decision Trees, SVMs, Ensemble Learning.' },
            { title: 'Module 3: Unsupervised Learning & Clustering', content: 'K-Means, Hierarchical Clustering, Principal Component Analysis (PCA).' },
            { title: 'Module 4: Deep Learning & Neural Networks', content: 'Artificial Neural Networks, Activation Functions, CNNs, Image Classification.' }
        ],
        faqs: [
            { q: 'What is the future scope of AI & Machine Learning?', a: 'AI is transforming every industry worldwide, creating unprecedented demand for skilled AI/ML engineers.' }
        ]
    }
};

/* DOM Content Loaded Initialization */
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initActiveNavLinks();
    initStatsCounter();
    initSmoothScroll();
    initCourseFilters();
    initCourseSearch();
    initAccordion();
    initDynamicCourseDetails();
    initBackToTop();
});

/* Navbar Mobile Toggle & Scroll Active Highlight */
function initNavigation() {
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });
    }

    // Header scroll background effect
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                navbar.style.boxShadow = '0 4px 20px rgba(15, 23, 42, 0.08)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.boxShadow = 'none';
            }
        }
    });
}

/* Set Active Nav Link Based on Current Page */
function initActiveNavLinks() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath || (currentPath === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

/* Smooth Scroll helper */
function scrollToSection(sectionId) {
    const el = document.getElementById(sectionId);
    if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
    }
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId.length > 1) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    // Close mobile nav if open
                    const navLinks = document.getElementById('nav-links');
                    const mobileToggle = document.getElementById('mobile-toggle');
                    if (navLinks && navLinks.classList.contains('active')) {
                        navLinks.classList.remove('active');
                        if (mobileToggle) mobileToggle.querySelector('i').className = 'fa-solid fa-bars';
                    }
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

/* Animated Stat Counter */
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    if (!statNumbers.length) return;

    let animated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target'));
                    const suffix = stat.getAttribute('data-suffix') || '';
                    if (isNaN(target)) return;

                    let count = 0;
                    const speed = Math.max(1, Math.ceil(target / 50));

                    const updateCount = () => {
                        count += speed;
                        if (count < target) {
                            stat.innerText = count + suffix;
                            setTimeout(updateCount, 30);
                        } else {
                            stat.innerText = target + suffix;
                        }
                    };
                    updateCount();
                });
            }
        });
    }, { threshold: 0.3 });

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) observer.observe(statsSection);
}

/* Course Filters Logic */
function initCourseFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const courseCards = document.querySelectorAll('.course-card[data-category]');

    if (!filterButtons.length || !courseCards.length) return;

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-filter');

            courseCards.forEach(card => {
                const cardCat = card.getAttribute('data-category');
                if (category === 'all' || cardCat === category) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
}

/* Course Live Search */
function initCourseSearch() {
    const searchInput = document.getElementById('courseSearch');
    const courseCards = document.querySelectorAll('.course-card');

    if (!searchInput || !courseCards.length) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();

        courseCards.forEach(card => {
            const title = card.querySelector('.course-title')?.innerText.toLowerCase() || '';
            const desc = card.querySelector('.course-desc')?.innerText.toLowerCase() || '';

            if (title.includes(query) || desc.includes(query)) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    });
}

/* Accordion Toggle (FAQs & Course Modules) */
function initAccordion() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isOpen = item.classList.contains('active');

            // Optional: close other accordions in same parent
            const siblingItems = item.parentElement.querySelectorAll('.accordion-item');
            siblingItems.forEach(sib => sib.classList.remove('active'));

            if (!isOpen) {
                item.classList.add('active');
            }
        });
    });
}

/* Dynamic Course Details Page URL Parameter Loader */
function initDynamicCourseDetails() {
    const detailsContainer = document.getElementById('dynamic-course-container');
    if (!detailsContainer) return;

    const urlParams = new URLSearchParams(window.location.search);
    const courseKey = urlParams.get('course') || 'python-full-stack';

    const course = COURSE_DATABASE[courseKey] || COURSE_DATABASE['python-full-stack'];

    // Update Page Hero Title & Breadcrumb
    const pageTitle = document.getElementById('course-hero-title');
    const breadcrumbCurrent = document.getElementById('breadcrumb-course');
    if (pageTitle) pageTitle.innerText = course.title;
    if (breadcrumbCurrent) breadcrumbCurrent.innerText = course.title;

    // Render Main Info
    let modulesHTML = '';
    course.modules.forEach((mod, idx) => {
        modulesHTML += `
            <div class="accordion-item ${idx === 0 ? 'active' : ''}">
                <button class="accordion-header">
                    <span>${mod.title}</span>
                    <i class="fa-solid fa-chevron-down"></i>
                </button>
                <div class="accordion-content">
                    <p>${mod.content}</p>
                </div>
            </div>
        `;
    });

    let faqsHTML = '';
    course.faqs.forEach((faq, idx) => {
        faqsHTML += `
            <div class="accordion-item ${idx === 0 ? 'active' : ''}">
                <button class="accordion-header">
                    <span><i class="fa-regular fa-circle-question text-gold"></i> ${faq.q}</span>
                    <i class="fa-solid fa-chevron-down"></i>
                </button>
                <div class="accordion-content">
                    <p>${faq.a}</p>
                </div>
            </div>
        `;
    });

    let techTagsHTML = course.technologies.map(t => `<span class="tech-tag"><i class="fa-solid fa-check text-green"></i> ${t}</span>`).join('');
    let careerRolesHTML = course.careerRoles.map(r => `<li><i class="fa-solid fa-briefcase text-cyan"></i> ${r}</li>`).join('');

    detailsContainer.innerHTML = `
        <div class="course-detail-layout">
            <div class="course-main-info">
                <div class="glass-card p-4">
                    <span class="course-badge mb-2">${course.badge}</span>
                    <h2 class="section-title mt-2">${course.title}</h2>
                    <p class="section-subtitle text-left m-0 mb-4">${course.description}</p>
                    
                    <div class="detail-block">
                        <h3>Technologies & Tools Covered</h3>
                        <div class="tech-tags">${techTagsHTML}</div>
                    </div>
                </div>

                <div class="glass-card p-4">
                    <div class="detail-block">
                        <h3>Who Should Join & Prerequisites</h3>
                        <p><strong>Target Audience:</strong> ${course.whoShouldJoin}</p>
                        <p class="mt-2"><strong>Prerequisites:</strong> ${course.prerequisites}</p>
                    </div>
                </div>

                <div class="glass-card p-4">
                    <div class="detail-block">
                        <h3>Complete Training Curriculum</h3>
                        <div class="accordion mt-3">${modulesHTML}</div>
                    </div>
                </div>

                <div class="glass-card p-4">
                    <div class="detail-block">
                        <h3>Training Methodology & Project Learning</h3>
                        <p class="mb-3">Our 4-stage methodology ensures you move from foundational theory to corporate readiness:</p>
                        <ul class="course-highlights">
                            <li><i class="fa-solid fa-graduation-cap text-gold"></i> <strong>1. Interactive Classes:</strong> Conceptual clarity with live coding demonstrations.</li>
                            <li><i class="fa-solid fa-code text-green"></i> <strong>2. Daily Practice Labs:</strong> Hands-on coding exercises and logic building challenges.</li>
                            <li><i class="fa-solid fa-folder-open text-cyan"></i> <strong>3. Capstone Projects:</strong> Develop 3 to 5 real-world industry applications and push code to GitHub.</li>
                            <li><i class="fa-solid fa-briefcase text-primary"></i> <strong>4. Placement Preparation:</strong> Resume building, mock interviews, and drive invites.</li>
                        </ul>
                    </div>
                </div>

                <div class="glass-card p-4">
                    <div class="detail-block">
                        <h3>Career Opportunities & Roles</h3>
                        <ul class="course-highlights mt-3">${careerRolesHTML}</ul>
                    </div>
                </div>

                <div class="glass-card p-4">
                    <div class="detail-block">
                        <h3>Certification & Placement Assistance</h3>
                        <p><strong>Certification:</strong> Earn an official Course Completion Certificate from TS Software Solutions upon successful project evaluation.</p>
                        <p class="mt-2"><strong>Placement Support:</strong> Receive 1-on-1 resume optimization, technical mock interviews with IT leads, communication grooming, and drive notifications for positions across Ananthapur, Hyderabad, and Bangalore.</p>
                    </div>
                </div>

                <div class="glass-card p-4">
                    <div class="detail-block">
                        <h3>Frequently Asked Questions</h3>
                        <div class="accordion mt-3">${faqsHTML}</div>
                    </div>
                </div>
            </div>

            <div class="course-sidebar">
                <div class="glass-card course-sidebar-card">
                    <h3 class="font-heading">Course Quick Summary</h3>
                    <ul class="sidebar-summary-list">
                        <li><span>Duration:</span> <strong>${course.duration}</strong></li>
                        <li><span>Category:</span> <strong>${course.category}</strong></li>
                        <li><span>Mode:</span> <strong>Classroom / Online</strong></li>
                        <li><span>Location:</span> <strong>Ramnagar, Ananthapur</strong></li>
                        <li><span>Placement Support:</span> <strong>Dedicated Assistance</strong></li>
                        <li><span>Certificate:</span> <strong>Official Verified Certificate</strong></li>
                    </ul>
                    
                    <button class="btn btn-primary w-100 btn-lg mt-3" onclick="openDemoModal('${course.title}')">
                        <i class="fa-solid fa-calendar-check"></i> Book Free Demo Class
                    </button>
                    <a href="tel:+918008066034" class="btn btn-outline w-100 mt-2">
                        <i class="fa-solid fa-phone"></i> Call +91 80080 66034
                    </a>
                </div>
            </div>
        </div>
    `;

    // Re-initialize Accordion event listeners for newly injected elements
    initAccordion();
}

/* Modal Open / Close Logic */
function openDemoModal(courseName = '') {
    const modal = document.getElementById('demoModal');
    const courseSelect = document.getElementById('courseSelect');
    const modalTitle = document.getElementById('modalTitle');

    if (courseName && modalTitle) {
        modalTitle.innerText = `Enquire for ${courseName}`;
        if (courseSelect) {
            courseSelect.value = courseName;
        }
    } else if (modalTitle) {
        modalTitle.innerText = 'Book Free Demo Class';
    }

    if (modal) {
        modal.classList.add('active');
    }
}

function closeDemoModal() {
    const modal = document.getElementById('demoModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

function enquireCourse(courseName) {
    openDemoModal(courseName);
}

/* Video Shorts Modal Handler */
function playVideoModal(title, subtitle) {
    const modal = document.getElementById('videoModal');
    const modalTitle = document.getElementById('videoModalTitle');
    const modalSub = document.getElementById('videoModalSub');

    if (modalTitle) modalTitle.innerText = title;
    if (modalSub) modalSub.innerText = subtitle;

    if (modal) {
        modal.classList.add('active');
    }
}

function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

/* Form Submit Handling */
/* Helper function to submit incoming leads directly to Django Centralized REST API */
async function submitInquiryToApi(inquiryData) {
    const leadId = 'LEAD-' + Math.floor(1000 + Math.random() * 9000);
    const dateStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const timeStr = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    const newLead = {
        lead_id: leadId,
        name: inquiryData.name || 'Anonymous Student',
        phone: inquiryData.phone || '',
        email: inquiryData.email || 'N/A',
        course: inquiryData.course || 'General Inquiry',
        inquiry_type: inquiryData.type || 'Demo Request',
        status: 'new',
        date_str: dateStr,
        time_str: timeStr,
        notes: inquiryData.notes || 'Submitted via public website form.'
    };

    const baseUrl = window.API_BASE_URL || '/api';
    const response = await fetch(`${baseUrl}/inquiries/create/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newLead)
    });

    if (!response.ok) {
        throw new Error(`Server returned HTTP ${response.status}`);
    }

    return await response.json();
}

/* Form Submit Handling */
async function handleFormSubmit(event) {
    event.preventDefault();
    const nameInput = event.target.querySelector('input[type="text"]');
    const phoneInput = event.target.querySelector('input[type="tel"]');
    const courseSelect = event.target.querySelector('select');
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn ? submitBtn.innerHTML : '';

    const name = nameInput ? nameInput.value.trim() : 'Student';
    const phone = phoneInput ? phoneInput.value.trim() : '';
    const course = courseSelect ? courseSelect.value : 'Python Full Stack Development';

    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Submitting...';
    }

    try {
        await submitInquiryToApi({
            name: name,
            phone: phone,
            course: course,
            type: 'Free Demo Booking',
            notes: 'Booked demo class from website pop-up modal.'
        });

        closeDemoModal();
        showToast(`🎉 Inquiry Received! Thank you ${name}. Our counselor will call you at ${phone || 'your phone number'}.`);
        event.target.reset();
    } catch (err) {
        console.error('Failed to post inquiry to API:', err);
        showToast('⚠️ Unable to submit your request right now. Please try again or call us at +91 80080 66034.');
    } finally {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
        }
    }
}

/* 2026 Smart Contact Form Handler with Validation & Success Card Swap */
async function handleSmartContactSubmit(event) {
    event.preventDefault();
    
    const nameInput = document.getElementById('cName');
    const phoneInput = document.getElementById('cPhone');
    const emailInput = document.getElementById('cEmail');
    const courseSelect = document.getElementById('cCourse');
    const messageInput = document.getElementById('cMessage');

    const groupName = document.getElementById('groupName');
    const groupPhone = document.getElementById('groupPhone');
    const groupEmail = document.getElementById('groupEmail');
    const groupCourse = document.getElementById('groupCourse');

    // Reset error states
    [groupName, groupPhone, groupEmail, groupCourse].forEach(g => g && g.classList.remove('has-error'));

    let isValid = true;

    // Validate Name
    const nameVal = nameInput ? nameInput.value.trim() : '';
    if (!nameVal) {
        if (groupName) groupName.classList.add('has-error');
        isValid = false;
    }

    // Validate Phone (10 digits)
    const phoneVal = phoneInput ? phoneInput.value.replace(/[^0-9]/g, '') : '';
    if (!phoneVal || phoneVal.length < 10) {
        if (groupPhone) groupPhone.classList.add('has-error');
        isValid = false;
    }

    // Validate Email
    const emailVal = emailInput ? emailInput.value.trim() : '';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailVal || !emailRegex.test(emailVal)) {
        if (groupEmail) groupEmail.classList.add('has-error');
        isValid = false;
    }

    // Validate Course
    const courseVal = courseSelect ? courseSelect.value : '';
    if (!courseVal) {
        if (groupCourse) groupCourse.classList.add('has-error');
        isValid = false;
    }

    if (!isValid) {
        showToast('⚠️ Please fix the highlighted fields in the form.');
        return;
    }

    // Show Loading State on Submit Button
    const submitBtn = document.getElementById('cSubmitBtn');
    const btnText = document.getElementById('btnSubmitText');
    const btnIcon = document.getElementById('btnSubmitIcon');

    if (submitBtn) submitBtn.disabled = true;
    if (btnText) btnText.innerText = 'Sending...';
    if (btnIcon) btnIcon.className = 'fa-solid fa-spinner fa-spin';

    const msgVal = messageInput ? messageInput.value.trim() : '';

    try {
        await submitInquiryToApi({
            name: nameVal,
            phone: phoneVal,
            email: emailVal,
            course: courseVal,
            type: 'Contact Inquiry',
            notes: msgVal || 'Inquiry submitted from Contact Us page.'
        });

        // Swap Form to Success State
        const formContainer = document.getElementById('contactFormContainer');
        const successCard = document.getElementById('contactSuccessCard');

        if (formContainer) formContainer.style.display = 'none';
        if (successCard) successCard.style.display = 'block';

        showToast(`🎉 Message Sent! Thank you ${nameVal}. Our counselor will reach out shortly.`);
    } catch (err) {
        console.error('Contact form submission failed:', err);
        showToast('⚠️ Unable to submit your request right now. Please try again or call us at +91 80080 66034.');
    } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (btnText) btnText.innerText = 'Send Message';
        if (btnIcon) btnIcon.className = 'fa-solid fa-arrow-right submit-arrow';
    }
}

async function handleDemoPageSubmit(event) {
    event.preventDefault();
    const nameInput = document.getElementById('dName');
    const phoneInput = document.getElementById('dPhone');
    const emailInput = document.getElementById('dEmail');
    const courseSelect = document.getElementById('dCourse');
    const batchSelect = document.getElementById('dBatch');
    const submitBtn = event.target.querySelector('button[type="submit"]');

    const name = nameInput ? nameInput.value.trim() : '';
    const phone = phoneInput ? phoneInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const course = courseSelect ? courseSelect.value : '';
    const batch = batchSelect ? batchSelect.value : 'Standard Batch';

    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Reserving Seat...';
    }

    try {
        await submitInquiryToApi({
            name: name,
            phone: phone,
            email: email,
            course: course,
            type: 'Free Demo Class Booking',
            notes: `Demo booked for batch: ${batch}`
        });

        showToast(`🎯 Demo Seat Reserved! Thank you ${name} for choosing ${course}. Details sent via SMS/Call.`);
        event.target.reset();
    } catch (err) {
        console.error('Demo page form submission failed:', err);
        showToast('⚠️ Unable to reserve demo seat right now. Please try again or call us at +91 80080 66034.');
    } finally {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fa-solid fa-calendar-check"></i> Reserve My Free Demo Seat';
        }
    }
}

async function handleCareerFormSubmit(event) {
    event.preventDefault();
    const nameInput = document.getElementById('applicantName');
    const emailInput = document.getElementById('applicantEmail');
    const phoneInput = document.getElementById('applicantPhone');
    const posSelect = document.getElementById('jobPositionSelect');
    const msgInput = document.getElementById('applicantMessage');
    const submitBtn = event.target.querySelector('button[type="submit"]');

    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const phone = phoneInput ? phoneInput.value.trim() : '';
    const pos = posSelect ? posSelect.value : 'General Position';
    const msg = msgInput ? msgInput.value.trim() : '';

    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Submitting...';
    }

    try {
        await submitInquiryToApi({
            name: name,
            phone: phone,
            email: email,
            course: `${pos} (Job Applicant)`,
            type: 'Career Job Application',
            notes: msg || `Applied for position: ${pos}`
        });

        showToast(`✅ Application Submitted! Thank you ${name}. Our HR team will review your application for ${pos}.`);
        event.target.reset();
    } catch (err) {
        console.error('Career application submission failed:', err);
        showToast('⚠️ Unable to submit application right now. Please try again or call HR at +91 80080 66034.');
    } finally {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Submit Application';
        }
    }
}

function resetSmartContactForm() {
    const form = document.getElementById('contactForm');
    if (form) form.reset();

    const formContainer = document.getElementById('contactFormContainer');
    const successCard = document.getElementById('contactSuccessCard');
    const submitBtn = document.getElementById('cSubmitBtn');
    const btnText = document.getElementById('btnSubmitText');
    const btnIcon = document.getElementById('btnSubmitIcon');

    if (submitBtn) submitBtn.disabled = false;
    if (btnText) btnText.innerText = 'Send Message';
    if (btnIcon) btnIcon.className = 'fa-solid fa-arrow-right submit-arrow';

    ['groupName', 'groupPhone', 'groupEmail', 'groupCourse'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.remove('has-error');
    });

    if (successCard) successCard.style.display = 'none';
    if (formContainer) formContainer.style.display = 'block';
}

// Add real-time input error clearing
document.addEventListener('DOMContentLoaded', () => {
    ['cName', 'cPhone', 'cEmail', 'cCourse'].forEach(id => {
        const input = document.getElementById(id);
        if (input) {
            input.addEventListener('input', () => {
                const group = input.closest('.modern-form-group');
                if (group) group.classList.remove('has-error');
            });
            input.addEventListener('change', () => {
                const group = input.closest('.modern-form-group');
                if (group) group.classList.remove('has-error');
            });
        }
    });
});

/* Open Write Review Handler */
function openReviewModal() {
    showToast("🌟 Redirecting to Google Review form for TS Software Solutions, Ramnagar...");
    setTimeout(() => {
        window.open('https://maps.google.com', '_blank');
    }, 1500);
}

/* Toast Notifications */
function showToast(message) {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${message}</span>`;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 4500);
}

/* Back to Top Button */
function initBackToTop() {
    let btn = document.querySelector('.back-to-top');

    if (!btn) {
        btn = document.createElement('button');
        btn.className = 'back-to-top';
        btn.setAttribute('aria-label', 'Back to top');
        btn.innerHTML = `<i class="fa-solid fa-arrow-up"></i>`;
        document.body.appendChild(btn);

        btn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });
}
