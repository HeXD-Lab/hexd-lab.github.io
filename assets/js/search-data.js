// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "publications by categories in reversed chronological order. Lab member names are underlined.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "Research projects from the HeXD Lab.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-team",
          title: "Team",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-congratulations-to-anish-for-recieving-the-undergraduate-research-scholar-award",
          title: 'Congratulations to Anish for recieving the Undergraduate Research Scholar Award!',
          description: "",
          section: "News",},{id: "news-congratulations-to-sarah-and-venkatasai-for-recieving-the-undergraduate-research-scholar-award",
          title: 'Congratulations to Sarah and Venkatasai for recieving the Undergraduate Research Scholar Award!',
          description: "",
          section: "News",},{id: "news-our-paper-personalized-dance-synthesis-based-on-physical-and-cognitive-intensities-was-conditionally-accepted-to-ieee-vr",
          title: 'Our paper Personalized Dance Synthesis Based on Physical and Cognitive Intensities was conditionally...',
          description: "",
          section: "News",},{id: "news-our-paper-gaze-based-prediction-of-cognitive-load-in-augmented-reality-was-conditionally-accepted-to-etra",
          title: 'Our paper Gaze-based Prediction of Cognitive Load in Augmented Reality was conditionally accepted...',
          description: "",
          section: "News",},{id: "news-congrats-to-sarah-for-recieving-the-undergraduate-research-scholar-award-for-the-second-time",
          title: 'Congrats to Sarah for recieving the Undergraduate Research Scholar Award for the second...',
          description: "",
          section: "News",},{id: "news-dr-alghofaili-was-nominated-for-the-2026-provost-s-award-for-faculty-excellence-in-undergraduate-research-mentoring",
          title: 'Dr. Alghofaili was nominated for the 2026 Provost’s Award for Faculty Excellence in...',
          description: "",
          section: "News",},{id: "news-our-paper-customdance-customized-3d-dance-generation-with-coarse-to-fine-human-centered-interactive-control-was-conditionally-accepted-to-siggraph-asia",
          title: 'Our paper CustomDance: Customized 3D Dance Generation with Coarse-to-Fine Human-Centered Interactive Control was...',
          description: "",
          section: "News",},{id: "news-ben-xulong-tang-will-join-sony-creative-ai-lab-as-a-research-intern",
          title: 'Ben (Xulong) Tang will join Sony Creative AI Lab as a Research Intern....',
          description: "",
          section: "News",},{id: "news-dr-alghofaili-will-serve-on-the-siggraph-2027-technical-papers-committee",
          title: 'Dr. Alghofaili will serve on the SIGGRAPH 2027 Technical Papers Committee.',
          description: "",
          section: "News",},{id: "news-our-paper-intercoach-a-learner-responsive-xr-system-for-interactive-motor-skill-training-through-construction-practice-and-correction-agents-was-conditionally-accepted-to-ieee-vr",
          title: 'Our paper InterCoach: A Learner-Responsive XR System for Interactive Motor-Skill Training through Construction,...',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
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
            },},{id: "projects-personalized-ar-dance",
          title: 'Personalized AR Dance',
          description: "Generating choreography people can shape, practice, and learn in augmented reality.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ar-dance/";
            },},{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
