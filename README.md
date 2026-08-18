# TS Software Solutions Website

A professional, high-converting, multi-page static website for **TS Software Solutions** — Ananthapur's premier software training and placement institute based in Ramnagar, Ananthapur, Andhra Pradesh, India.

---

## 🛠️ Technology Stack
- **HTML5**: Semantic markup, accessible forms, meta SEO tags.
- **CSS3**: Custom variables, white responsive theme, flexbox/grid, glassmorphism components.
- **JavaScript (ES6+)**: Vanilla JS for navigation, live search, course filtering, dynamic URL parameter parsing, accordions, and form validation.

---

## 📁 Project Structure

```
Ts solutions/
│
├── index.html              # Home Page (Hero, Stats, Popular Courses preview, CTA)
├── about.html              # About Us (Mission, Vision, 5-Pillar Methodology, Stats)
├── courses.html            # Courses Catalogue (10 courses, Category Filters, Search)
├── course-details.html     # Dynamic Course Detail (URL query loader: ?course=slug)
├── placements.html         # Placements & Success Stories (Journey, Interview Prep)
├── careers.html            # Careers Page (7 Job Cards, Work Culture, Application Form)
├── contact.html            # Contact Page (Address, Helpline, Contact Form, Demo Form #demo)
├── privacy-policy.html     # Privacy Policy Page
├── terms.html              # Terms of Service Page
├── refund-policy.html       # Refund & Cancellation Policy Page
│
├── styles.css              # Main unified stylesheet (Variables, White Theme, Utilities)
├── app.js                  # Modular application logic & course database
│
├── assets/
│   ├── logos/
│   │   └── favicon.svg     # TS Monogram Favicon
│   ├── images/             # Recommended image assets folder
│   ├── videos/             # Recommended video assets folder
│   ├── icons/              # SVG icons folder
│   └── README.md           # Image & Media instructions guide
│
├── README.md               # Project documentation & Client handover guide
└── .gitignore              # Git ignore rules
```

---

## 🚀 How to Run Locally

### Option 1: Double-Click (Direct Browser)
Open any `.html` file (e.g. `index.html`) directly in Google Chrome, Microsoft Edge, or Mozilla Firefox.

### Option 2: Local HTTP Server (Python / Node)
Using Python (Pre-installed on most systems):
```bash
python -m http.server 8080
```
Then visit `http://localhost:8080` in your web browser.

---

## ✏️ Maintenance & Client Handover Instructions

### 1. How to Update Phone Number & WhatsApp
- **Primary Phone Number**: Search for `+91 80080 66034` across the HTML files (`index.html`, `about.html`, `contact.html`, etc.) and replace with your new number.
- **WhatsApp Link**: Update `https://wa.me/918008066034` in the floating WhatsApp anchor tag across all HTML files.

### 2. How to Update Email Address
- Search for `tstechnology2000@gmail.com` in HTML files and replace with your official email address.

### 3. How to Update Course Information
All course details, modules, prerequisites, and FAQs are managed in `app.js` under the `COURSE_DATABASE` object.
To edit or add a course:
1. Open `app.js`.
2. Locate `COURSE_DATABASE`.
3. Modify the existing course entry (e.g. `'python-full-stack'`) or add a new key.

### 4. How to Update Placement Success Stories
Placement cards are structured cleanly inside `placements.html` under the `.placement-gallery-grid` section. Simply edit the HTML block with student names, companies, and roles.

### 5. How to Add Images & Videos
Place image files in `assets/images/` and update `src` attributes in HTML or CSS background images. Refer to `assets/README.md` for sizing guidelines.

---

## ☁️ How to Deploy to Production

This is a static website and can be deployed for free or minimal cost on any web host:

- **Vercel**: Run `npx vercel` or import the project directory on Vercel Dashboard.
- **Netlify**: Drag and drop the `Ts solutions` folder into Netlify Drop.
- **GitHub Pages**: Push code to GitHub repository and enable GitHub Pages under repository settings.
- **cPanel / Shared Hosting**: Upload all files to the `public_html` directory via FTP/File Manager.

---

## © License & Copyright
© 2026 TS Software Solutions. All rights reserved. Ramnagar, Ananthapur, Andhra Pradesh.
