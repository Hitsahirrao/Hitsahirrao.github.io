# Hitesh Ahirrao — Portfolio

A professional React portfolio built with a dark navy + gold executive theme.
No UI library dependencies — pure React + CSS-in-JS.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm start
```
Opens at **http://localhost:3000**

### 3. Build for production
```bash
npm run build
```
Output goes to the `/build` folder — ready to deploy.

---

## 📁 Project Structure

```
portfolio-project/
├── public/
│   └── index.html          # HTML shell
├── src/
│   ├── index.js            # React entry point
│   ├── App.js              # Root component
│   └── Portfolio.jsx       # ← All portfolio content & styles
├── package.json
└── README.md
```

---

## ✏️ How to Customise

All content lives in `src/Portfolio.jsx`. Edit the data arrays near the top of the file:

| Constant      | What it controls                  |
|---------------|-----------------------------------|
| `ROLES`       | Typed hero taglines               |
| `EDUCATION`   | Education timeline cards          |
| `SKILLS`      | Skill bars (name + percentage)    |
| `TAGS`        | Skill badge pills                 |
| `PROJECTS`    | Project cards                     |
| `CERTS`       | Certification cards               |

### Add your resume
Drop your `resume.pdf` into the `/public` folder.

### Update contact links
Search for `hiteshahirrao282001@gmail.com` and the LinkedIn/GitHub URLs and replace them with your own.

---

## 🎨 Design Tokens

All colours are CSS variables in the `CSS` string inside `Portfolio.jsx`:

```css
--navy:   #080C14   /* main background      */
--gold:   #C9A84C   /* primary accent       */
--accent: #4A9EBA   /* secondary accent     */
--muted:  #8A93A6   /* body / muted text    */
--cream:  #F0EAD6   /* headings             */
```

---

## 📦 Dependencies

| Package          | Version  | Purpose           |
|------------------|----------|-------------------|
| react            | ^18.2.0  | UI library        |
| react-dom        | ^18.2.0  | DOM renderer      |
| react-scripts    | 5.0.1    | CRA build tools   |

No other dependencies required.

---

## 🌐 Deployment

### Vercel (recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
Drag the `/build` folder into [netlify.com/drop](https://netlify.com/drop).

### GitHub Pages
```bash
npm install --save-dev gh-pages
# Add to package.json scripts: "deploy": "gh-pages -d build"
npm run build && npm run deploy
```
