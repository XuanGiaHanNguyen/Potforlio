import { WikiHeader } from "./components/WikiHeader";
import { WikiSidebar } from "./components/WikiSidebar";
import { WikiInfobox } from "./components/WikiInfobox";
import { WikiTableOfContents } from "./components/WikiTableOfContents";
import picture from "../assets/CAM_1477.jpg";


export default function App() {
  const infoboxData = [
    { label: "Full name", value: "Xuan Gia Han Nguyen" },
    {
      label: "Education",
      value: "University of South Florida, B.S. Computer Science",
    },
    {
      label: "Current role",
      value: "Student Software Engineer, Moffitt Cancer Center",
    },
    {
      label: "Skills",
      value: "Python · Go · JavaScript · TypeScript · Java · C++ · Swift · R",
    },
  ];

  const tocItems = [
    { title: "Education", level: 1 },
    { title: "Experience", level: 1 },
    { title: "Moffitt Cancer Center", level: 2 },
    { title: "Guardiene AI", level: 2 },
    { title: "LotusAI", level: 2 },
    { title: "Projects", level: 1 },
    { title: "ToastTutor", level: 2 },
    { title: "Parking Allocation Simulator", level: 2 },
    { title: "Publications", level: 1 },
    { title: "Technical Skills", level: 1 },
    { title: "Contact", level: 1 },
  ];

  return (
    <div className="min-h-screen bg-white">
      <WikiHeader />

      <div className="flex">
        <WikiSidebar />

        <main className="flex-1 px-8 py-6 max-w-5xl">
          <h1 className="text-4xl font-serif border-b border-[#a2a9b1] pb-2 mb-4">
            Han Nguyen
          </h1>

          <div className="text-sm text-gray-600 mb-6">
            From Wikipedia, the free encyclopedia
          </div>

           

          <WikiInfobox image={picture} title="Portfolio" data={infoboxData} />

          <p className="mb-4">
            Han (Hannah) Nguyen is a student software engineer and portfolio
            developer with hands-on experience in AI-driven biomedical
            applications, full-stack web engineering, and cloud-enabled product
            delivery. She combines strong academic performance with internships
            that focus on meaningful outcomes for healthcare, safety, and
            user-facing systems.
          </p>

          <WikiTableOfContents items={tocItems} />

          <h2
            id="education"
            className="text-2xl font-serif border-b border-[#a2a9b1] mt-8 mb-4"
          >
            Education
          </h2>

          <p className="mb-4">
            In 2024, Han started enrolling at the University of South Florida,
            pursuing a Bachelor of Science in Computer Science with a minor
            in Mathematics, with an expected graduation date of May 2028.
            Currently, she's maintaining a 3.9 GPA alongside research and
            engineering roles in healthcare and AI.
          </p>

          <div className="mb-4 text-base">
            <h3 id="relevant-course" className="text-xl font-serif mt-6 mb-2">
              Relevant Coursework
            </h3>
            <p>
              Data Structures &amp; Algorithms, Operating Systems, Distributed
              Systems, Computer Networks, Object-Oriented Programming &amp;
              Design, Probability &amp; Statistics, Discrete Math, Database
              Design
            </p>

            <h3 id="leadership-activities" className="text-xl font-serif mt-6 mb-2">
              Leadership &amp; Activities
            </h3>
            <p>
              Served as Technical/Social Media Chair at the Brain-Computer
              Interface Club at USF, committee member at the Society of Women
              Engineers, and volunteer at HealthHack and the OneUSF
              Undergraduate Research Conference. Member of Rewriting the Code,
              CodePath, and Out4U.
            </p>
          </div>

          <h2
            id="experience"
            className="text-2xl font-serif border-b border-[#a2a9b1] mt-8 mb-4 "
          >
            Experience
          </h2>

          <h3
            id="moffitt-cancer-center"
            className="text-xl font-serif mt-6 mb-2"
          >
            Moffitt Cancer Center
          </h3>

          <p className="mb-6">
            Since December 2025, Han has worked as a student software engineer
            at Moffitt Cancer Center, where she developed a biomedical AI
            platform integrating GatorTron-7B and Me-LLaMA 1.0.0 that
            automates clinical data extraction across 500+ oncology records,
            accelerating cancer diagnosis workflows. She also built an
            interactive R Shiny dashboard to evaluate model performance
            across 6+ clinical datasets, visualizing accuracy, prediction
            trends, and comparative benchmarking. In addition, she improved
            the research team's productivity by standardizing documentation
            workflows and facilitating weekly technical meetings with faculty
            advisors and peer mentors.
          </p>

          <h3 id="guardiene-ai" className="text-xl font-serif mt-6 mb-2">
            Guardiene AI
          </h3>

          <p className="mb-6">
            From February to May 2026, Han interned as a software engineer at
            Guardiene AI, where she helped develop an AI-powered web platform
            designed to protect children from online predators, collaborating
            with 10+ professors and developers at the University of South
            Florida. She built a multi-tier notification system using a 3-layer
            caching strategy with IndexedDB, achieving sub-second alert
            delivery and instant notification state restoration, and integrated
            a chatbot assistant into both an authenticated dashboard and a
            public-facing chatbot, enabling dual persistence via Firestore and
            localStorage. She additionally automated testing and builds using
            GitHub Actions CI, optimizing UI performance and accessibility to
            achieve Lighthouse scores above 95.
          </p>

          <h3 id="lotusai" className="text-xl font-serif mt-6 mb-2">
            USF Morsani College of Medicine 
          </h3>
      
          <p className="mb-6">
            Between May and August 2025, Han worked as a software engineering
            intern at LotusAI, where she built a food-as-medicine recommendation
            system for Tampa General Hospital using RAG retrieval and large
            language models to generate over 1,100 curated recipes across 63
            clinical conditions. She implemented an invite-only iOS sign-up
            flow with Clerk authentication, centralized error handling, and
            per-screen loading states to streamline onboarding, and designed an
            asynchronous polling flow across 11 REST API endpoints that streamed
            partial results as they completed, reducing user drop-off during
            long-running recipe generation. She also wrote a 47-test suite in
            Jest covering ingredient search, recipe mapping, and dashboard
            logic, achieving 87% test coverage.
          </p>

          <h2
            id="projects"
            className="text-2xl font-serif border-b border-[#a2a9b1] mt-8 mb-4"
          >
            Projects
          </h2>

          <h3 id="toasttutor" className="text-xl font-serif mt-6 mb-2">
            ToastTutor
          </h3>
          
          <p className="mb-6">
            ToastTutor is a full-stack tutoring platform connecting K–12
            students with qualified peer tutors, developed by a 4-person team
            that Han led, featuring secure payments and a searchable tutor
            directory. She developed a tutor listing page with Redis caching
            and filtering that optimized retrieval by 80%, along with a
            calendar view for tracking scheduled sessions. She also integrated
            Stripe payments to enable secure, session-based checkout flows with
            dynamic tutor pricing.
          </p>

          <h3
            id="parking-allocation-simulator"
            className="text-xl font-serif mt-6 mb-2"
          >
            Parking Allocation Simulator
          </h3>
          
          <p className="mb-6">
            The Parking Allocation Simulator models a real-time parking system
            managing 40+ concurrent vehicles across multiple vehicle
            categories, with collision-free movement enabled by A* pathfinding
            and priority-based slot allocation. Han designed a concurrent
            processing architecture handling 800+ spatial updates per second
            and broadcasting live vehicle state every 50ms via WebSocket. She
            also engineered an interactive traffic monitoring dashboard using
            Next.js and the Canvas API for real-time vehicle tracking,
            leveraging server-side rendering to improve performance and SEO.
          </p>

          
          <h2
            id="technical-skills"
            className="text-2xl font-serif border-b border-[#a2a9b1] mt-8 mb-4"
          >
            Technical Skills
          </h2>

          <div className="mb-6">
            <p>Languages: Python, Go, JavaScript, TypeScript, Java, C++, Swift, R, HTML, CSS</p>
            <p>Frameworks: React, Next.js, Node.js, Express.js, Django, FastAPI, Spring Boot, Tailwind CSS, R Shiny</p>
            <p>Tools: Git, GitHub, Docker, Jest, Lighthouse, Postman, Clerk, Stripe</p>
            <p>Cloud & Databases: AWS, Supabase, Firebase, MongoDB, PostgreSQL, Redis</p>
          </div>

         
          <div className="border-t border-[#a2a9b1] pt-4 text-sm text-gray-600">
            <p>
              Categories:{" "}
              <a href="#" className="text-[#0645ad] hover:underline">
                Portfolio
              </a>{" "}
              |{" "}
              <a href="#" className="text-[#0645ad] hover:underline">
                Software Engineering
              </a>{" "}
              |{" "}
              <a href="#" className="text-[#0645ad] hover:underline">
                AI
              </a>{" "}
              |{" "}
              <a href="#" className="text-[#0645ad] hover:underline">
                Web Development
              </a>
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
