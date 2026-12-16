# JSON-Driven Personal Portfolio Website

**Author:** Chris Emmanuel I. Butal 

**Section:** CSFV1

## Project Description

A responsive, JSON-driven personal portfolio website built using HTML5, CSS3, vanilla JavaScript, and a static JSON data file. The website retrieves portfolio information from `data/portfolio.json` using JavaScript's `fetch()` API and dynamically displays the content across different sections.

The design follows a distinctive farm-journal aesthetic inspired by cozy farming games, combining a countryside field guide, parchment-inspired layouts, and interactive interface elements.

## Technologies Used

- **HTML5** – Semantic page structure and content organization
- **CSS3** – Flexbox, Grid, media queries, CSS variables, transitions, and animations
- **Vanilla JavaScript** – Dynamic content rendering and interactive functionality
- **JSON** – Static data storage for portfolio information
- **Git and GitHub** – Version control and repository hosting
- **GitHub Pages** – Website deployment

## Visual Design and Theme

The interface uses a farm-journal and field-guide design rather than a conventional portfolio template.

Its visual elements include:

- A persistent forest-green navigation sidebar on desktop
- A compact navigation layout for mobile devices
- A save-file-inspired welcome panel and framed profile portrait
- A handwritten-style About section
- A backpack-inspired skill inventory
- Quest-board-inspired project cards with individual project images
- A learning and education timeline
- A mailbox-inspired contact section
- Warm parchment backgrounds, forest-green accents, and harvest-gold details
- A custom fantasy lantern-themed light and dark mode toggle using an SVG asset

The design also includes subtle transitions and hover effects to make interactive elements more engaging.

## Features and Functionality

### 1. JSON-Driven Content
- Retrieves portfolio information from `data/portfolio.json`.
- Dynamically renders personal information, About content, skills, projects, education, social links, and footer details.
- Supports adding or updating portfolio records directly through the JSON file without manually editing the page structure.

### 2. Project Showcase
- Displays projects using dynamically generated project cards.
- Supports individual project screenshots through image paths specified in JSON.
- Displays project titles, descriptions, categories, and technologies.
- Provides Live Demo and GitHub links when valid URLs are supplied.
- Includes smooth hover effects on project links.

### 3. Project Category Filtering
- Provides an All Projects option to display every project.
- Allows visitors to filter projects by their assigned category.
- Automatically generates category options based on the project records in the JSON file.

### 4. Skills Inventory
- Dynamically displays skills from the JSON data.
- Organizes skills into an inventory-inspired layout.

### 5. Education Section
- Displays educational records in a structured timeline.
- Organizes records by educational level.
- Shows institution names, attendance years, and applicable programs or academic strands without unnecessary field labels.

### 6. Theme Toggle
- Includes a custom fantasy lantern-themed light and dark mode switch.
- Uses the `fantasy-lantern.svg` asset for the lantern visual.
- Uses CSS variables to support consistent theme changes across the interface.

### 7. Navigation and Accessibility
- Provides responsive navigation for desktop and mobile screens.
- Highlights the currently active section while scrolling.
- Includes a back-to-top button.
- Uses semantic HTML elements and keyboard focus styles.

### 8. Data Handling and Error Feedback
- Validates the response when retrieving the JSON file.
- Provides loading feedback while portfolio data is being retrieved.
- Displays visible error handling when the data cannot be loaded.

### 9. Contact and Social Links
- Displays contact information and social media links dynamically.
- Includes Instagram, Facebook, GitHub, and Gmail contact tiles.
- Supports clickable links when valid destinations are provided.
- Uses an email link to open the visitor's default email application.

## Project Structure

```text
portfolio/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── data/
│   └── portfolio.json
│
├── images/
│   ├── profile.jpg
│   ├── project1.jpg
│   ├── project2.jpg
│   ├── project3.jpg
│   └── fantasy-lantern.svg
│
└── README.md
```

## Running the Project Locally

To run the portfolio website locally:

1. Open the project folder in **Visual Studio Code**.
2. Open the `index.html` file.
3. Right-click anywhere inside the HTML editor.
4. Select **Open with Live Server**.
5. Your default browser will automatically open the website through a local development server.

Whenever you make changes to your HTML, CSS, JavaScript, or JSON files, save them and refresh the browser to see the updates.

**Note:** Make sure the `data/portfolio.json` file and the required image files are inside their correct project directories.

## Customizing the Portfolio

Portfolio content can be updated through `data/portfolio.json`.

You can customize the following information:

- Personal information and profile details
- About section content
- Skills and inventory records
- Project titles, descriptions, images, links, categories, and technologies
- Educational background
- Email address and social media links
- Footer information

To add a project, create another object inside the `projects` array and provide its corresponding information.

For project screenshots, place the image files inside the `images/` directory and specify their paths in the corresponding JSON records.

Remember to replace placeholder values with your actual information.

## GitHub Repository

https://github.com/chrysyy/portfolio

## Live Website

https://chrysyy.github.io/portfolio/

## Deployment

To publish the website using GitHub Pages:

1. Push the project files to the root directory of a public GitHub repository.
2. Open the repository's **Settings**.
3. Navigate to **Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose the `main` branch and `/(root)` directory.
6. Click **Save**.
7. Wait for GitHub Pages to publish the website.

After deployment, test the following:

- Website loading and JSON retrieval
- Profile and project images
- Fantasy lantern theme toggle
- Project category filtering
- Live Demo and GitHub links
- Light and dark mode functionality
- Navigation and active-section highlighting
- Contact and social media links
- Responsive layout on desktop and mobile devices

## Contact and Social Links

To update contact information, edit `personalInfo.email` and the corresponding entries inside the `socialLinks` array in `data/portfolio.json`.

The Mailbox section automatically displays the available Instagram, Facebook, GitHub, and Gmail links. Replace the placeholder usernames and URLs with your actual account information.

A social media tile becomes clickable only when a valid destination URL is provided. Gmail uses the configured email address to generate a `mailto:` link.
