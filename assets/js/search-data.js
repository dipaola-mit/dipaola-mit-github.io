// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-research",
          title: "research",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-media",
          title: "media",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/media/";
          },
        },{id: "nav-blog",
          title: "blog",
          description: "A random assortment of academia, AI, education, and democracy. Inspired by the academic bloggers that came before me (s/o [Crystal Lee](https://crystaljjlee.com/blog/)).",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-so-you-want-to-apply-to-the-media-lab",
        
          title: "so you want to apply to the media lab?",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/applying-to-the-media-lab/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-a-simple-inline-announcement",
          title: 'A simple inline announcement.',
          description: "",
          section: "News",},{id: "news-a-long-announcement-with-details",
          title: 'A long announcement with details',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-a-simple-inline-announcement-with-markdown-emoji-sparkles-smile",
          title: 'A simple inline announcement with Markdown emoji! :sparkles: :smile:',
          description: "",
          section: "News",},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{id: "projects-chatgpt-in-schools",
          title: 'ChatGPT in Schools',
          description: "a short curriculum to introduce students to LLMs including how they work and how to think about their appropriate use",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ChatGPTinSchools/";
            },},{id: "projects-developing-ai-literacy-daily",
          title: 'Developing AI Literacy (DAILy)',
          description: "a hands-on middle school curriculum to introduce students to machine learning, generative AI, and ethics",
          section: "Projects",handler: () => {
              window.location.href = "/projects/DAILy/";
            },},{id: "projects-data-privacy-for-youth",
          title: 'Data Privacy for Youth',
          description: "three hands-on activities about data privacy for K-9 students",
          section: "Projects",handler: () => {
              window.location.href = "/projects/DataPrivacyCurric/";
            },},{id: "projects-projectstem-cse2",
          title: 'ProjectSTEM CSE2',
          description: "a 12-week middle-school course about AI",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ProjectSTEM/";
            },},{id: "projects-introduction-to-social-robotics",
          title: 'Introduction to Social Robotics',
          description: "six middle school lessons on topics about social robots and ethics of robots",
          section: "Projects",handler: () => {
              window.location.href = "/projects/SocialRobotCurric/";
            },},{id: "projects-student-voices-in-ai",
          title: 'Student Voices in AI',
          description: "an extracurricular club for middle and high school students to design AI policy in their schools",
          section: "Projects",handler: () => {
              window.location.href = "/projects/studentvoices/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%64%69%70%61%6F%6C%61@%6D%69%74.%65%64%75", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/danielladipaola", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=qvpSQS8AAAAJ", "_blank");
        },
      },{
        id: 'social-media_lab',
        title: 'Media_lab',
        section: 'Socials',
        handler: () => {
          window.open("https://www.media.mit.edu/people/dipaola/overview/", "_blank");
        },
      },];
