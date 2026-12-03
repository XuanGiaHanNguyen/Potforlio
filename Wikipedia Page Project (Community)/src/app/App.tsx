import { WikiHeader } from "./components/WikiHeader";
import { WikiSidebar } from "./components/WikiSidebar";
import { WikiInfobox } from "./components/WikiInfobox";
import { WikiTableOfContents } from "./components/WikiTableOfContents";
import { WikiThumbnail } from "./components/WikiThumbnail";
import picture from "../assets/pfp.jpeg";
import moffittPhoto from "../assets/moffitt-cancer-center.jpg";
import tghPhoto from "../assets/tampa-general-hospital.jpg";
import toastCalendar from "../assets/toasttutor-calendar.jpg";
import toastCheckout from "../assets/toasttutor-checkout.jpg";
import parkingSim from "../assets/parking-simulator.png";
import processEngineGif from "../assets/processengine-factory.gif";
import cadenlyHeader from "../assets/cadenly-header.jpg";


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
      value: "Python · Go · JavaScript · TypeScript · Java · C++ · C · Swift · R",
    },
  ];

  const tocItems = [
    { title: "Education", level: 1 },
    { title: "Experience", level: 1 },
    { title: "Moffitt Cancer Center", level: 2 },
    { title: "LotusAI", level: 2 },
    { title: "Guardiene AI", level: 2 },
    { title: "Projects", level: 1 },
    { title: "ToastTutor", level: 2 },
    { title: "Parking Allocation Simulator", level: 2 },
    { title: "ProcessEngine", level: 2 },
    { title: "Cadenly", level: 2 },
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
            Han (Hannah) Nguyen is a student software engineer and
            undergraduate researcher with hands-on experience in AI-driven
            biomedical applications, clinical language models, full-stack web
            engineering, and cloud-enabled product delivery. Alongside strong
            academic performance, she has co-authored published research in
            sign language translation and malware classification, and her
            internships focus on meaningful outcomes for healthcare, safety,
            and user-facing systems.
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
            Currently, she's maintaining a 3.9 GPA while contributing to
            research and engineering work in healthcare AI and applied machine
            learning.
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

          <div className="flow-root">
          <h3
            id="moffitt-cancer-center"
            className="text-xl font-serif mt-6 mb-2"
          >
            Moffitt Cancer Center
          </h3>

          <WikiThumbnail
            caption="Moffitt Cancer Center in Tampa, where Han does biomedical AI research"
            src={moffittPhoto}
            width={300}
            aspect="4/3"
          />

          <p className="mb-4">
            Since December 2025, Han has worked as a student software engineer
            at Moffitt Cancer Center, where she contributes to biomedical AI
            research. She engineered a scalable biomedical LLM evaluation
            pipeline spanning 5 models and 10+ benchmark datasets, using
            SLURM-orchestrated H100 and CPU workloads to reproduce 96% of
            published performance. She also validated pooling logic across 4
            data modalities covering 10,771 patients, manually recomputing
            patch-level mean-pooling and cross-checking it against pipeline
            output to confirm 92% numerical agreement. In addition, she
            supports the research team by standardizing documentation
            workflows and facilitating weekly technical meetings with faculty
            advisors and peer mentors.
          </p>
          </div>

          <div className="flow-root">
          <h3 id="lotusai" className="text-xl font-serif mt-6 mb-2">
            LotusAI
          </h3>

          <WikiThumbnail
            caption="Tampa General Hospital, LotusAI's partner on the food-as-medicine project"
            src={tghPhoto}
            align="left"
            width={300}
            aspect="5/4"
          />

          <p className="mb-4">
            From February to May 2026, Han interned as a software engineer at
            LotusAI, where she built a food-as-medicine recommendation system
            for elderly patients in a project collaboration with Tampa General
            Hospital, using RAG retrieval and
            large language models to generate over 1,100 curated recipes across
            63 clinical conditions and reduce manual dietitian lookup time. She
            architected a DynamoDB-backed dashboard backend spanning 6 widgets,
            eliminating a full-table-scan anti-pattern and reusing 10+ existing
            functions to avoid duplicate state and reduce query latency, and
            designed a WebSockets flow across 11 REST API endpoints that streams
            partial results as they complete, reducing user drop-off during long
            recipe generation. She also wrote a 47-test suite in Jest covering
            ingredient search, recipe data mapping, and dashboard logic,
            reaching 87% code coverage and running automatically on every code
            push.
          </p>
          </div>

          <h3 id="guardiene-ai" className="text-xl font-serif mt-6 mb-2">
            Guardiene AI
          </h3>

          <p className="mb-4">
            From May to August 2025, Han interned as a software engineer at
            Guardiene AI, where she helped develop an AI-powered web platform
            designed to protect children from online predators, collaborating
            with 10+ professors and developers at the University of South
            Florida. She built a multi-tier notification system using a 3-layer
            caching strategy with IndexedDB, achieving sub-second alert delivery
            and instant notification state restoration on page reload, and
            integrated a chatbot assistant into both an authenticated dashboard
            and a public chatbot by building 2 server-side API routes that proxy
            a Cloud Function, enabling dual persistence via Firestore and
            localStorage. She additionally automated testing and builds with a
            GitHub Actions CI workflow and optimized the UI for performance and
            accessibility, achieving 95+ Lighthouse scores with sub-200ms edge
            response times.
          </p>

          <h2
            id="projects"
            className="text-2xl font-serif border-b border-[#a2a9b1] mt-8 mb-4"
          >
            Projects
          </h2>

          <div className="flow-root">
          <h3 id="toasttutor" className="text-xl font-serif mt-6 mb-2">
            ToastTutor
          </h3>

          <p className="mb-4">
            ToastTutor is a full-stack tutoring platform connecting K–12
            students with qualified peer tutors, developed by a 4-person team
            that Han led, featuring secure payments and a searchable tutor
            directory. She developed a tutor listing page with Redis caching
            and filtering, measuring an 80% improvement in retrieval time,
            along with a calendar view for tracking scheduled sessions. She
            also integrated Stripe payments to enable secure, session-based
            checkout flows with dynamic tutor pricing. The platform is built with
            Django, React, Supabase, Redis, Stripe, and GitHub Actions, and a
            walkthrough is available as a{" "}
            <a
              href="https://www.youtube.com/watch?v=0wnn2L0FkWc"
              target="_blank"
              rel="noreferrer"
              className="text-[#0645ad] hover:underline"
            >
              demo video on YouTube
            </a>.
          </p>

          <div className="grid grid-cols-2 gap-4 max-w-2xl">
            <WikiThumbnail
              caption="ToastTutor's meetings calendar for tracking booked sessions"
              src={toastCalendar}
              align="none"
              width="100%"
            />
            <WikiThumbnail
              caption="ToastTutor checkout with per-tutor session pricing"
              src={toastCheckout}
              align="none"
              width="100%"
            />
          </div>
          </div>

          <div className="flow-root">
          <h3
            id="parking-allocation-simulator"
            className="text-xl font-serif mt-6 mb-2"
          >
            Parking Allocation Simulator
          </h3>

          <WikiThumbnail
            caption="Real-time traffic monitoring dashboard with live parking stats"
            src={parkingSim}
            align="left"
            width={340}
            aspect="3/2"
          />

          <p className="mb-4">
            The Parking Allocation Simulator explores multi-agent coordination
            by modeling a real-time parking system that manages 40+ concurrent
            vehicles across 3 vehicle categories, with collision-free movement
            enabled by A* pathfinding, priority-based slot allocation, and
            intersection yielding logic. Han designed a concurrent processing
            architecture with thread synchronization handling 800+ spatial
            updates per second and broadcasting live vehicle state to clients
            every 50ms via WebSocket. She also engineered an
            interactive traffic monitoring dashboard using Next.js and the
            Canvas API to observe vehicle behavior in real time, leveraging
            server-side rendering to improve performance, SEO, and user
            experience. It is built with Spring Boot, Next.js, the Canvas API,
            and WebSocket, and the{" "}
            <a
              href="https://github.com/XuanGiaHanNguyen/Parkcore-Frontend"
              target="_blank"
              rel="noreferrer"
              className="text-[#0645ad] hover:underline"
            >
              frontend source code
            </a>{" "}
            is published on GitHub.
          </p>
          </div>

          <div className="flow-root">
          <h3 id="processengine" className="text-xl font-serif mt-6 mb-2">
            ProcessEngine
          </h3>

          <WikiThumbnail
            caption="Factory mode in ProcessEngine: a toy factory is built, tested over a 24-hour day and compared with the optimizers"
            src={processEngineGif}
            width={340}
          />

          <p className="mb-4">
            ProcessEngine is a browser-based factory-building game backed by a
            production-scheduling optimizer, consisting of a C++20 engine, a
            Crow HTTP and WebSocket server, and an Angular user interface.
            Players lay out machines, suppliers and conveyor belts on a 3D
            factory floor across three difficulty levels, then simulate the
            design over a 24-hour day to see how much inventory value it
            produces. The game can also build factories automatically, offer
            hints that name the single change worth the most profit, and score
            a design against the best known result. The game is{" "}
            <a
              href="https://processengine.onrender.com"
              target="_blank"
              rel="noreferrer"
              className="text-[#0645ad] hover:underline"
            >
              playable online
            </a>{" "}
            and its{" "}
            <a
              href="https://github.com/XuanGiaHanNguyen/ProcessEngine"
              target="_blank"
              rel="noreferrer"
              className="text-[#0645ad] hover:underline"
            >
              source code
            </a>{" "}
            is published on GitHub.
          </p>

          <p className="mb-4">
            The underlying engine models production as a discrete-time
            scheduling problem, in which recipes convert inputs into outputs
            over time using a limited number of workers. Eight solvers run side
            by side, including dynamic programming, branch and bound, beam
            search, simulated annealing and a linear-programming relaxation
            built on an in-house simplex implementation, and every result is
            re-checked by an independent validator. After profiling showed the
            exact solvers spending more than half their time on memory
            allocation, a compact state representation, pooled buffers and an
            open-addressing hash map made them 5.7 to 6.9 times faster.
          </p>
          </div>

          <div className="flow-root">
          <h3 id="cadenly" className="text-xl font-serif mt-6 mb-2">
            Cadenly
          </h3>

          <WikiThumbnail
            caption="Cadenly, an automatic meeting scheduler"
            src={cadenlyHeader}
            align="left"
            width={340}
          />

          <p className="mb-4">
            Cadenly is an automatic meeting scheduler that turns a meeting
            recording into conflict-free calendar tasks without relying on
            cloud services. A Python (FastAPI) pipeline transcribes the audio
            locally with Whisper, summarizes it with a hand-implemented
            TextRank algorithm, and extracts action items with a locally run
            Llama 3.1 8B model, then resolves each task's owner and deadline. A
            Java (Spring Boot) engine schedules the tasks using weighted
            interval scheduling, a dynamic-programming method that chooses the
            set of tasks with the greatest total priority that can be finished
            before their deadlines.
          </p>

          <p className="mb-4">
            To prevent double-booking when many users reserve the same resource
            at once, the scheduler uses per-resource locking, which was
            benchmarked against an optimistic alternative under 200 concurrent
            threads. Confirmed bookings are broadcast to a Next.js dashboard
            over WebSocket in about 34 milliseconds. Under load testing the
            engine handled up to 2,982 requests per second, and in 15 repeated
            adversarial runs the extraction step produced no tasks that had not
            been stated in the meeting. The{" "}
            <a
              href="https://github.com/XuanGiaHanNguyen/Cadenly"
              target="_blank"
              rel="noreferrer"
              className="text-[#0645ad] hover:underline"
            >
              source code
            </a>{" "}
            is published on GitHub.
          </p>
          </div>

          <h2
            id="technical-skills"
            className="text-2xl font-serif border-b border-[#a2a9b1] mt-8 mb-4"
          >
            Technical Skills
          </h2>

          <div className="mb-6">
            <p>Languages: Python, Go, JavaScript, TypeScript, Java, C++, C, Swift, R, HTML, CSS</p>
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
