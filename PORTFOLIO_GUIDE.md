# Portfolio update guide

## Add a project

Open `projects.js` and add one object inside `window.PORTFOLIO_PROJECTS`. Keep the project details accurate. Use `In progress` while you are working on it and `Completed` after it is finished. Do not add a sample project as completed work.

```js
window.PORTFOLIO_PROJECTS = [
  {
    projectName: "Your real project title",
    description: "A short, clear summary of what you built.",
    category: "Data Analytics Projects",
    image: "images/projects/your-project-image.png",
    skills: ["Excel", "Power BI"],
    problem: "What question or task did the project address?",
    approach: "What steps did you take?",
    results: "What did you find, finish or learn?",
    githubUrl: "https://github.com/your-name/your-repository",
    liveUrl: "https://your-live-project.example",
    status: "In progress"
  }
];
```

The example above is a template only. Replace every example value with details from your own work. Use one of these category names:

- `Accounting Projects`
- `Data Analytics Projects`
- `AI Business Analytics Projects`
- `Cyber Security Projects`

`image`, `githubUrl` and `liveUrl` can be empty strings when you do not have them. The card will show the existing image placeholder and omit empty links. Add the image under `images/projects/`. To edit a project, change its object. To remove one, delete its object from the array. The cards and category filters are rendered from this list automatically.

## Add LinkedIn and GitHub profile links

Update `PORTFOLIO_LINKS` in `projects.js` when the public profile URLs are ready:

```js
window.PORTFOLIO_LINKS = {
  linkedin: "https://www.linkedin.com/in/your-profile/",
  github: "https://github.com/your-name"
};
```

The profile links only appear when a valid HTTP or HTTPS URL is provided.

## Publish changes through GitHub

1. Create a GitHub repository and push the contents of this `ghanshyam_portfolio` folder. Do not commit credentials or private files.
2. In Netlify, choose **Add new site** and import the repository. Set the publish directory to the folder containing `index.html` (use `ghanshyam_portfolio` if the repository root is its parent). No build command is needed for this plain HTML, CSS and JavaScript site.
3. In Vercel, import the same repository, choose the folder containing `index.html` as the project root, and deploy it as a static site. No framework build command is needed.
4. Each push to the connected production branch triggers a new deployment. Edit `projects.js`, add any image files, commit and push. The host publishes the update automatically.

If this folder itself is the GitHub repository root, choose `.` as the publish or project root. Keep the HTML, CSS, JS, resume and `images` folder together so relative links continue to work.

## Secure admin dashboard later

This website has no login or private admin panel. A secure dashboard would need a backend API, a database for project and profile data, server-side authentication, authorization checks, secure image storage and upload validation, HTTPS, and secret management. The browser should never contain database credentials or privileged API keys. The static `projects.js` workflow is suitable for public portfolio content, where edits are made in the repository and then deployed by the host.

## Contact form behavior

The contact form validates the fields in the browser and opens the visitor's email application with a prepared message addressed to the portfolio email. It does not store or send form submissions on a server. A server-backed form would need a trusted form service or an API endpoint with spam protection and safe handling of personal data.
