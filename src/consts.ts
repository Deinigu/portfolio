// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

// The name of the site, used in the title and meta tags.
export const SITE_TITLE = "Diego López Reduello";
export const SITE_DESCRIPTION =
  "This is the portfolio of Diego López Reduello!";
export const SITE_NAME = "Deinigu";
// Public contact address shown on the contact page. Use a forwarding alias
// (Firefox Relay, SimpleLogin...), never a personal inbox, so it can be
// disabled and rotated if it attracts spam. It's stored base64-encoded and
// reversed so the plain address never appears in the source or the HTML:
//   node -e 'console.log(btoa("you@example.com").split("").reverse().join(""))'
export const CONTACT_EMAIL_ENCODED = "t92YuwWah1mev1GQqRma3cjZ3VHc";

export const LINKEDIN = {
  name: "LinkedIn",
  href: "https://www.linkedin.com/in/dlreduello/",
  label: "Follow me on LinkedIn",
  icon: `<svg viewBox="0 0 16 16" width="32" height="32" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4v7.225z"/></svg>`,
};

// Social media links for the header
export const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/Deinigu",
    label: "Follow me on GitHub",
    icon: `<svg viewBox="0 0 16 16" width="32" height="32" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>`,
  },
  LINKEDIN,
  {
    name: "YouTube",
    href: "https://www.youtube.com/@deltablade_",
    label: "Subscribe to my channel on YouTube",
    icon: `<svg viewBox="0 0 576 512" width="32" height="32" fill="currentColor"><path d="M549.655 124.083c-6.281-23.65-24.76-42.188-48.5-48.448C465.336 64 288 64 288 64S110.664 64 74.845 75.635c-23.74 6.26-42.219 24.798-48.5 48.448C16 160.033 16 256.016 16 256.016s0 95.983 10.345 131.933c6.281 23.65 24.76 42.188 48.5 48.448C110.664 448 288 448 288 448s177.336 0 213.155-11.635c23.74-6.26 42.219-24.798 48.5-48.448C560 351.999 560 256.016 560 256.016s0-95.983-10.345-131.933zM232 334.857v-157.71l142.857 78.857L232 334.857z"/></svg>`,
  },
  {
    name: "Itch.io",
    href: "https://deinigu.itch.io/",
    label: "Play my games on Itch.io",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" height="32" width="32" viewBox="0 0 245.37069 220.73612" fill="currentColor"><path d="M31.99 1.365C21.287 7.72.2 31.945 0 38.298v10.516C0 62.144 12.46 73.86 23.773 73.86c13.584 0 24.902-11.258 24.903-24.62 0 13.362 10.93 24.62 24.515 24.62 13.586 0 24.165-11.258 24.165-24.62 0 13.362 11.622 24.62 25.207 24.62h.246c13.586 0 25.208-11.258 25.208-24.62 0 13.362 10.58 24.62 24.164 24.62 13.585 0 24.515-11.258 24.515-24.62 0 13.362 11.32 24.62 24.903 24.62 11.313 0 23.773-11.714 23.773-25.046V38.298c-.2-6.354-21.287-30.58-31.988-36.933C180.118.197 157.056-.005 122.685 0c-34.37.003-81.228.54-90.697 1.365zm65.194 66.217a28.025 28.025 0 0 1-4.78 6.155c-5.128 5.014-12.157 8.122-19.906 8.122a28.482 28.482 0 0 1-19.948-8.126c-1.858-1.82-3.27-3.766-4.563-6.032l-.006.004c-1.292 2.27-3.092 4.215-4.954 6.037a28.5 28.5 0 0 1-19.948 8.12c-.934 0-1.906-.258-2.692-.528-1.092 11.372-1.553 22.24-1.716 30.164l-.002.045c-.02 4.024-.04 7.333-.06 11.93.21 23.86-2.363 77.334 10.52 90.473 19.964 4.655 56.7 6.775 93.555 6.788h.006c36.854-.013 73.59-2.133 93.554-6.788 12.883-13.14 10.31-66.614 10.52-90.474-.022-4.596-.04-7.905-.06-11.93l-.003-.045c-.162-7.926-.623-18.793-1.715-30.165-.786.27-1.757.528-2.692.528a28.5 28.5 0 0 1-19.948-8.12c-1.862-1.822-3.662-3.766-4.955-6.037l-.006-.004c-1.294 2.266-2.705 4.213-4.563 6.032a28.48 28.48 0 0 1-19.947 8.125c-7.748 0-14.778-3.11-19.906-8.123a28.025 28.025 0 0 1-4.78-6.155 27.99 27.99 0 0 1-4.736 6.155 28.49 28.49 0 0 1-19.95 8.124c-.27 0-.54-.012-.81-.02h-.007c-.27.008-.54.02-.813.02a28.49 28.49 0 0 1-19.95-8.123 27.992 27.992 0 0 1-4.736-6.155zm-20.486 26.49l-.002.01h.015c8.113.017 15.32 0 24.25 9.746 7.028-.737 14.372-1.105 21.722-1.094h.006c7.35-.01 14.694.357 21.723 1.094 8.93-9.747 16.137-9.73 24.25-9.746h.014l-.002-.01c3.833 0 19.166 0 29.85 30.007L210 165.244c8.504 30.624-2.723 31.373-16.727 31.4-20.768-.773-32.267-15.855-32.267-30.935-11.496 1.884-24.907 2.826-38.318 2.827h-.006c-13.412 0-26.823-.943-38.318-2.827 0 15.08-11.5 30.162-32.267 30.935-14.004-.027-25.23-.775-16.726-31.4L46.85 124.08c10.684-30.007 26.017-30.007 29.85-30.007zm45.985 23.582v.006c-.02.02-21.863 20.08-25.79 27.215l14.304-.573v12.474c0 .584 5.74.346 11.486.08h.006c5.744.266 11.485.504 11.485-.08v-12.474l14.304.573c-3.928-7.135-25.79-27.215-25.79-27.215v-.006l-.003.002z"/></svg>`,
  },
  {
    name: "X (Twitter)",
    href: "https://twitter.com/DeiniguDev",
    label: "Follow me on Twitter/X",
    icon: `<svg viewBox="0 0 16 16" width="32" height="32" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M5.026 15c6.038 0 9.341-5.003 9.341-9.334q.002-.211-.006-.422A6.7 6.7 0 0 0 16 3.542a6.7 6.7 0 0 1-1.889.518 3.3 3.3 0 0 0 1.447-1.817 6.533 6.533 0 0 1-2.084.794A3.286 3.286 0 0 0 7.875 6.03a9.325 9.325 0 0 1-6.766-3.429A3.286 3.286 0 0 0 2.92 6.13a3.27 3.27 0 0 1-1.487-.41v.041a3.288 3.288 0 0 0 2.633 3.218 3.203 3.203 0 0 1-.865.115c-.211 0-.416-.021-.615-.059a3.283 3.283 0 0 0 3.067 2.277A6.588 6.588 0 0 1 1 13.542 9.29 9.29 0 0 0 5.026 15z"/></svg>`,
  },
  {
    name: "Contact",
    href: `${import.meta.env.BASE_URL.replace(/\/$/, "")}/contact/`,
    label: "Get in touch",
    icon: `<svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  },
];

export interface Certifications {
  title: string;
  imageSrc: string;
  link: string;
}
// The certifications obtained, with their titles, image sources, and links.
export const certifications: Certifications[] = [
  {
    title: "Microsoft Certified: Azure AI Engineer Associate",
    imageSrc:
      "https://learn.microsoft.com/en-us/media/learn/certification/badges/microsoft-certified-associate-badge.svg",
    link: "https://learn.microsoft.com/api/credentials/share/es-es/DiegoLpezReduello-6168/D283023F8C82FC1D?sharingId",
  },
  {
    title: "Machine Learning Specialization",
    imageSrc:
      "https://coursera-university-assets.s3.amazonaws.com/b4/5cb90bb92f420b99bf323a0356f451/Icon.png",
    link: "https://www.coursera.org/account/accomplishments/specialization/B13ANDOH6KSR",
  },
  {
    title: "Microsoft Certified: Azure AI Fundamentals",
    imageSrc:
      "https://learn.microsoft.com/en-us/media/learn/certification/badges/microsoft-certified-fundamentals-badge.svg",
    link: "https://www.credly.com/badges/84ca4507-36c2-4351-b3e4-351c56844016/linked_in_profile",
  },
  {
    title: "Deep Learning Specialization",
    imageSrc:
      "https://coursera-university-assets.s3.amazonaws.com/b4/5cb90bb92f420b99bf323a0356f451/Icon.png",
    link: "https://www.coursera.org/account/accomplishments/specialization/O2KWIQ4KNB4D",
  },
];

// The skills used in the portfolio, with their titles and image sources.
export interface Skill {
  title: string;
  imageSrc: string;
}

export interface SkillList {
  category: string;
  skills: Skill[];
}

export const skills: SkillList[] = [
  {
    category: "AI & Data Science",
    skills: [
      {
        title: "Keras",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/keras/keras-original.svg",
      },
      {
        title: "PyTorch",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",
      },
      {
        title: "Pandas",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
      },
      {
        title: "NumPy",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg",
      },
      {
        title: "OpenCV",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg",
      },
      {
        title: "TensorFlow",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
      },
      {
        title: "Scikit-learn",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg",
      },
      {
        title: "Matplotlib",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg",
      },
      {
        title: "Jupyter",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg",
      },
      {
        title: "CatBoost",
        imageSrc: "https://github.com/catboost.png",
      },
      {
        title: "Stable-Baselines3",
        imageSrc:
          "https://raw.githubusercontent.com/DLR-RM/stable-baselines3/master/docs/_static/img/logo.png",
      },
      {
        title: "Gymnasium",
        imageSrc: "https://github.com/Farama-Foundation.png",
      },
      {
        title: "YOLOv8",
        imageSrc: "https://github.com/ultralytics.png",
      },
      {
        title: "Power BI",
        imageSrc:
          "https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg",
      },
      {
        title: "Streamlit",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/streamlit/streamlit-original.svg",
      },
    ],
  },
  {
    category: "LLMs & MLOps",
    skills: [
      {
        title: "LangChain",
        imageSrc:
          "https://assets.streamlinehq.com/image/private/w_300,h_300,ar_1/f_auto/v1/icons/logos/langchain-ipuhh4qo1jz5ssl4x0g2a.png/langchain-dp1uxj2zn3752pntqnpfu2.png",
      },
      {
        title: "LangGraph",
        imageSrc:
          "/portfolio/icons/langgraph.svg",
      },
      {
        title: "Ollama",
        imageSrc:
          "https://registry.npmmirror.com/@lobehub/icons-static-png/latest/files/light/ollama.png",
      },
      {
        title: "Hugging Face",
        imageSrc:
          "https://huggingface.co/datasets/huggingface/brand-assets/resolve/main/hf-logo.svg",
      },
      {
        title: "Azure OpenAI",
        imageSrc:
          "https://az-icons.com/export/icons/ab7d4a660b7712dc407b9eef4c69f2ef.svg",
      },
      {
        title: "Azure AI Search",
        imageSrc:
          "https://github.com/maskati/azure-icons/blob/main/svg/Microsoft_Azure_Search/SearchService.svg?raw=true",
      },
      {
        title: "RAGAS",
        imageSrc: "https://github.com/explodinggradients.png",
      },
      {
        title: "DeepEval",
        imageSrc: "https://github.com/confident-ai.png",
      },
      {
        title: "Vertex AI",
        imageSrc:
          "https://unpkg.com/@lobehub/icons-static-svg@latest/icons/vertexai-color.svg",
      },
      {
        title: "Copilot Studio",
        imageSrc:
          "https://unpkg.com/@lobehub/icons-static-svg@latest/icons/copilot-color.svg",
      },
      {
        title: "Prefect",
        imageSrc: "https://github.com/PrefectHQ.png",
      },
      {
        title: "OpenAI API",
        imageSrc: "https://www.svgrepo.com/show/306500/openai.svg",
      },
      {
        title: "Azure Foundry",
        imageSrc:
          "https://github.com/maskati/azure-icons/blob/main/svg/Microsoft_Azure_MLTeamAccounts/AIStudioCreate.svg?raw=true",
      },
      {
        title: "Github Copilot",
        imageSrc:
          "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/github-copilot-icon.png",
      },
      {
        title: "Gemini",
        imageSrc:
          "https://unpkg.com/@lobehub/icons-static-svg@latest/icons/gemini-color.svg",
      },
      {
        title: "Google ADK",
        imageSrc:
          "https://google.github.io/adk-docs/assets/agent-development-kit.png",
      },
    ],
  },
  {
    category: "Web & API Development",
    skills: [
      {
        title: "FastAPI",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
      },
      {
        title: "Flask",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg",
      },
      {
        title: "Django",
        imageSrc: "https://www.svgrepo.com/show/373554/django.svg",
      },
      {
        title: "Angular",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg",
      },
      {
        title: "Astro",
        imageSrc:
          "https://icon.icepanel.io/Technology/png-shadow-512/Astro.png",
      },

      {
        title: "Spring Boot",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
      },
      {
        title: "DiscordJS",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/discordjs/discordjs-original.svg",
      },
    ],
  },
  {
    category: "Databases",
    skills: [
      {
        title: "MongoDB",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      },
      {
        title: "Mariadb",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mariadb/mariadb-original.svg",
      },
      {
        title: "Microsoft SQL",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-original.svg",
      },
      {
        title: "BigQuery",
        imageSrc:
          "https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/googlebigquery.svg",
      },
      {
        title: "ChromaDB",
        imageSrc:
          "https://weav.ai/hs-fs/hubfs/chroma-logo-FB287847E7-seeklogo.com.png?width=300&height=192&name=chroma-logo-FB287847E7-seeklogo.com.png",
      },
      {
        title: "SQLite",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg",
      },
      {
        title: "Supabase",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg",
      },
    ],
  },
  {
    category: "Programming Languages",
    skills: [
      {
        title: "Python",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
      {
        title: "JavaScript",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      {
        title: "TypeScript",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },
      {
        title: "C",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
      },
      {
        title: "C++",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
      },
      {
        title: "C#",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
      },
      {
        title: "Java",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
      },
      {
        title: "Markdown",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/markdown/markdown-original.svg",
      },
    ],
  },
  {
    category: "DevOps & Cloud",
    skills: [
      {
        title: "Docker",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      },
      {
        title: "Azure",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg",
      },
      {
        title: "Azure DevOps",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azuredevops/azuredevops-original.svg",
      },
      {
        title: "AWS",
        imageSrc:
          "https://uploads.concordia.net/2023/02/16161824/1200px-Amazon_Web_Services_Logo.svg-1.png",
      },
      {
        title: "Vercel",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
      },
      {
        title: "GitHub Pages",
        imageSrc:
          "https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/githubpages.svg",
      },
      {
        title: "Google Cloud",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg",
      },
      {
        title: "Microsoft Teams (Azure)",
        imageSrc:
          "https://upload.wikimedia.org/wikipedia/commons/5/50/Microsoft_Teams.png",
      },
    ],
  },
  {
    category: "Game Development",
    skills: [
      {
        title: "Godot",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/godot/godot-original.svg",
      },
      {
        title: "Unity",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/unity/unity-original.svg",
      },
      {
        title: "Pygame",
        imageSrc: "https://www.pygame.org/ftp/pygame-head-party.png",
      },
      {
        title: "Raylib",
        imageSrc:
          "https://upload.wikimedia.org/wikipedia/commons/f/f4/Raylib_logo.png",
      },
      {
        title: "Pico-8",
        imageSrc:
          "https://raw.githubusercontent.com/github/explore/4262c3bd938f34012322129aa29b0e9bd5a1048b/topics/pico-8/pico-8.png",
      },
    ],
  },
  {
    category: "Developer Tools",
    skills: [
      {
        title: "Visual Studio Code",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
      },
      {
        title: "Visual Studio",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/visualstudio/visualstudio-plain.svg",
      },
      {
        title: "Neovim",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/neovim/neovim-original.svg",
      },
      {
        title: "Git",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
      {
        title: "IntelliJ IDEA",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/intellij/intellij-original.svg",
      },
      {
        title: "Eclipse",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/eclipse/eclipse-original.svg",
      },
      {
        title: "GitHub",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
      },
      {
        title: "GitLab",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-original.svg",
      },
      {
        title: "Postman",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
      },
      {
        title: "Antigravity IDE",
        imageSrc:
          "https://unpkg.com/@lobehub/icons-static-svg@latest/icons/antigravity-color.svg",
      },
      {
        title: "Orca (Agentic IDE)",
        // Served from public/icons
        imageSrc: "/portfolio/icons/orca.png",
      },
    ],
  },
  {
    category: "OS & Platforms",
    skills: [
      {
        title: "Fedora",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fedora/fedora-original.svg",
      },
      {
        title: "Debian",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/debian/debian-original.svg",
      },
      {
        title: "Arch Linux",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/archlinux/archlinux-original.svg",
      },

      {
        title: "MacOS",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg",
      },
      {
        title: "Raspberry Pi",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/raspberrypi/raspberrypi-original.svg",
      },
      {
        title: "Android Studio",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg",
      },
      {
        title: "Arduino",
        imageSrc:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg",
      },
    ],
  },
];
interface CareerItem {
  title: string;
  company: string;
  period: string;
  description: string;
  skills: string[];
  type: "work" | "education" | "project";
}

export const careerItems: CareerItem[] = [
  {
    title: "Data Scientist",
    company: "Plain Concepts S.L.",
    period: "2024 - Present",
    description:
      "Designing and deploying production Generative AI in Python on Google Cloud and Azure: GenAI agents for beauty and fashion clients with Google ADK, Vertex AI and Gemini; RAG systems with LangChain, Azure AI Foundry, Azure OpenAI and Azure AI Search (also as Copilot Studio multi-agent flows for an engineering firm); LLM evaluation frameworks with DeepEval and RAGAS that gate releases in CI/CD; data pipelines with Prefect and BigQuery; LLM email automation for a food and beverage client (classification, extraction and reply drafting); a CatBoost sales forecasting model; and an audio-to-sheet-music deep learning MVP. Agents reach end users through Microsoft Teams.",
    skills: [
      "Python",
      "Generative AI",
      "AI Agents",
      "RAG",
      "LLM Evaluation",
      "Google ADK",
      "Vertex AI",
      "LangChain",
      "Azure AI Foundry",
      "Azure OpenAI",
      "Azure AI Search",
      "DeepEval",
      "BigQuery",
      "Prefect",
      "CatBoost",
      "Docker",
      "CI/CD",
    ],
    type: "work",
  },
  {
    title: "Curricular Intern",
    company: "Avanade Spain",
    period: "2024",
    description:
      "My university internship, working on web development and data projects: managing Microsoft SQL Server databases with Entity Framework and LINQ, building web features with JavaScript and TypeScript, and creating interactive Power BI reports for data analysis.",
    skills: [
      "Web Development",
      "Data Analysis",
      "SQL Server",
      "Entity Framework",
      "C#",
      "Azure",
      "Power BI",
      "JavaScript",
      "TypeScript",
    ],
    type: "work",
  },
  {
    title: "Software Engineer Degree",
    company: "University of Málaga",
    period: "2020 - 2024",
    description:
      "Bachelor's degree with focus on software engineering, computer theory and algorithms.",
    skills: [
      "Java",
      "C++",
      "Computer Science",
      "SQL",
      "Data Structures",
      "Algorithms",
      "Web Development",
    ],
    type: "education",
  },
  {
    title: "Technology Secondary School",
    company: "IES Ben Al Jatib",
    period: "2018 - 2020",
    description:
      "Completed secondary education with focus on technology, physics and math. Got ready for entrance exams to university.",
    skills: ["Physics", "Math", "Technology", "Electronics"],
    type: "education",
  },
];
