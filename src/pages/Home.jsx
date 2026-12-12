// import { HeroSection, AboutSection } from "../components/HeroAbout";
// import alexImage from "../assets/alex-represnt.png";
// import { useEffect, useRef, useState } from "react";

// import {
//   ArrowDown,
//   ArrowRight,
//   Sparkles,
//   ArrowUpRight,
//   ChevronLeft,
//   ChevronRight,
//   ExternalLink,
//   GraduationCap,
//   Pencil,
//   Plane,
//   TrendingUp,
//   Briefcase,
//   ShoppingCart,
//   Landmark,
//   CreditCard,
//   Clock,
//   Search,
//   Network,
//   ListChecks,
//   GitBranch,
//   FlaskConical,
//   Rocket,
// } from "lucide-react";

// const whatsappNumber = "2348122314775";
// const whatsappDisplay = "+234 812 231 4775";
// const xProfileUrl = "https://x.com/your_username";

// const buildProcess = [
//   {
//     icon: Search,
//     title: "Understand the problem",
//     text: 'Write down who it\'s for, what it must do, and what "done" looks like before touching code.',
//   },
//   {
//     icon: Network,
//     title: "Design before you build",
//     text: "Sketch the screens, the database tables, and the API endpoints. Fixing a diagram is faster than fixing code.",
//   },
//   {
//     icon: ListChecks,
//     title: "Break it into small tasks",
//     text: "Split the work into tasks of a few hours each and list the must-haves first, so a working version comes early.",
//   },
//   {
//     icon: GitBranch,
//     title: "Build one feature at a time",
//     text: "Finish each feature end to end (UI, API, database) on its own Git branch before starting the next.",
//   },
//   {
//     icon: FlaskConical,
//     title: "Test as you go",
//     text: "Check each feature when it's built, with API tests and a quick manual run, so bugs never pile up.",
//   },
//   {
//     icon: Rocket,
//     title: "Ship, then improve",
//     text: "Deploy early, collect feedback, and fix or refine in short cycles instead of one big release.",
//   },
// ];

// const reviews = [
//   {
//     id: 1,
//     name: "Client Name",
//     role: "Business Owner",
//     image: "/images/client-1.jpg",
//     message:
//       "Yesterday I attended my first event with lace Amis and I absolutely loved it. we had a tea ceremony at the beautiful hotel Palace and all the girls I met were super nice, with similar backgrounds and interesting experiences to share. I already booked more events and became a member. I will definitely recommend it!",
//   },
//   {
//     id: 2,
//     name: "Client Name",
//     role: "School Administrator",
//     image: "/images/client-2.jpg",
//     message:
//       "Yesterday I attended my first event with lace Amis and I absolutely loved it. we had a tea ceremony at the beautiful hotel Palace and all the girls I met were super nice, with similar backgrounds and interesting experiences to share. I already booked more events and became a member. I will definitely recommend it!",
//   },
//   {
//     id: 3,
//     name: "Client Name",
//     role: "Entrepreneur",
//     image: "/images/client-3.jpg",
//     message:
//       "Yesterday I attended my first event with lace Amis and I absolutely loved it. we had a tea ceremony at the beautiful hotel Palace and all the girls I met were super nice, with similar backgrounds and interesting experiences to share. I already booked more events and became a member. I will definitely recommend it!",
//   },
// ];

// // Shown automatically if a review image file is missing
// const avatarFallback =
//   "data:image/svg+xml;utf8," +
//   encodeURIComponent(
//     '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><rect width="44" height="44" fill="#94a3b8"/><circle cx="22" cy="17" r="8" fill="#e2e8f0"/><path d="M6 44c0-10 7-16 16-16s16 6 16 16z" fill="#e2e8f0"/></svg>',
//   );

// const technologies = [
//   "React",
//   "JavaScript",
//   "Node.js",
//   "MongoDB",
//   "Python",
//   "Django",
// ];

// const teamMembers = [
//   {
//     name: "Alexander Chukwuka",
//     role: "Founder & Lead Developer",
//     image:
//       "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=85",
//     description:
//       "Leading the vision, architecture, and development of digital solutions that turn ideas into practical products.",
//     skills: ["React", "MERN Stack", "Django"],
//     initials: "AC",
//   },
//   {
//     name: "Creative Team Member",
//     role: "UI/UX Designer",
//     image:
//       "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=85",
//     description:
//       "Focused on creating attractive, intuitive, and accessible interfaces that make technology easier to use.",
//     skills: ["UI Design", "UX Research", "Prototyping"],
//     initials: "CT",
//   },
//   {
//     name: "Technical Team Member",
//     role: "Software Developer",
//     image:
//       "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=85",
//     description:
//       "Building dependable application features, backend services, and integrations to support business growth.",
//     skills: ["APIs", "Databases", "JavaScript"],
//     initials: "TD",
//   },
// ];

// const services = [
//   {
//     number: "01",
//     icon: "🌐",
//     title: "Web Development",
//     description:
//       "We create modern, responsive, and high-performance websites that communicate your brand and deliver excellent user experiences.",
//     tags: ["React", "JavaScript", "Tailwind CSS"],
//   },
//   {
//     number: "02",
//     icon: "💻",
//     title: "Full-Stack Development",
//     description:
//       "We build complete web applications with interactive frontends, reliable backends, secure APIs, and database integration.",
//     tags: ["MERN Stack", "REST APIs", "Backend"],
//   },
//   {
//     number: "03",
//     icon: "🏫",
//     title: "School Management Systems",
//     description:
//       "We develop digital school solutions for student records, attendance, examinations, results, payments, and school administration.",
//     tags: ["Education", "Automation", "Management"],
//   },
//   {
//     number: "04",
//     icon: "🎨",
//     title: "UI/UX Design",
//     description:
//       "We design attractive, intuitive, and user-friendly interfaces that make digital products easier and more enjoyable to use.",
//     tags: ["User Experience", "Responsive UI", "Prototyping"],
//   },
//   {
//     number: "05",
//     icon: "🗄️",
//     title: "Database & Backend",
//     description:
//       "We create structured databases, dependable server-side systems, and APIs to support secure and efficient applications.",
//     tags: ["Django", "Node.js", "PostgreSQL"],
//   },
//   {
//     number: "06",
//     icon: "⚙️",
//     title: "Custom Software Solutions",
//     description:
//       "We develop tailored software applications that streamline business processes, reduce repetitive work, and solve practical problems.",
//     tags: ["Business Tools", "Automation", "Integration"],
//   },
// ];

// const heroLeftServices = [
//   { icon: GraduationCap, line1: "School", line2: "Websites" },
//   { icon: Pencil, line1: "Blog", line2: "Website" },
//   { icon: Plane, line1: "Travel", line2: "Agency" },
//   { icon: TrendingUp, line1: "Investment", line2: "Website" },
// ];

// const heroRightServices = [
//   { icon: Briefcase, line1: "Portfolio", line2: "Website" },
//   { icon: ShoppingCart, line1: "E-commerce", line2: "Website" },
//   { icon: Landmark, line1: "Online", line2: "Banking" },
//   { icon: CreditCard, line1: "Payment", line2: "Gateway" },
// ];

// function HeroServiceCard({ item, side, index, linked }) {
//   const Icon = item.icon;
//   const isLeft = side === "left";
//   const globalIndex = isLeft ? index : index + 4;

//   return (
//     <div
//       style={{ "--i": index, "--g": globalIndex }}
//       className={`${
//         isLeft ? "hero-card-left" : "hero-card-right"
//       } group relative flex flex-col items-center justify-center gap-1 rounded-lg border border-primary/50 bg-card/80 p-1.5 text-center text-primary backdrop-blur-md transition-colors duration-300 hover:border-primary hover:bg-primary/10 sm:flex-row sm:justify-start sm:gap-2.5 sm:rounded-xl sm:p-2.5 sm:text-left md:gap-3 md:p-3 lg:gap-2.5 lg:p-2.5 2xl:gap-3 2xl:p-3`}
//     >
//       <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-text text-background transition-transform duration-300 group-hover:scale-110 sm:h-8 sm:w-8 md:h-10 md:w-10 lg:h-8 lg:w-8 2xl:h-10 2xl:w-10">
//         <Icon className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 lg:h-4 lg:w-4 2xl:h-5 2xl:w-5" />
//       </span>

//       <span className="text-[9px] font-semibold leading-[1.15] text-text sm:text-[11px] md:text-sm lg:text-[11px] 2xl:text-sm">
//         {item.line1}
//         <br />
//         {item.line2}
//       </span>

//       {linked && (
//         <span
//           aria-hidden="true"
//           className={`hero-link ${isLeft ? "hero-link-left" : "hero-link-right"}`}
//         />
//       )}
//     </div>
//   );
// }

// const aboutStats = [
//   { value: 3, label: "Years experience" },
//   { value: featuredProjects.length, label: "Projects completed" },
//   { value: 20, label: "Happy clients" },
// ];

// export default function Home() {
//   // Hooks must live INSIDE the component
//   const [activeReview, setActiveReview] = useState(0);
//   const [reviewsPaused, setReviewsPaused] = useState(false);
//   const aboutRef = useRef(null);
//   const [aboutVisible, setAboutVisible] = useState(false);
//   const [statValues, setStatValues] = useState(aboutStats.map(() => 0));
//   const [projectPage, setProjectPage] = useState(0);
//   const [projectsPaused, setProjectsPaused] = useState(false);

//   const projectsPerPage = 3;

//   const totalProjectPages = Math.ceil(
//     featuredProjects.length / projectsPerPage,
//   );

//   const visibleProjects = featuredProjects.slice(
//     projectPage * projectsPerPage,
//     projectPage * projectsPerPage + projectsPerPage,
//   );

//   // Start About animations when the section scrolls into view
//   useEffect(() => {
//     const node = aboutRef.current;
//     if (!node) return;

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setAboutVisible(true);
//           observer.disconnect();
//         }
//       },
//       { threshold: 0.2 },
//     );

//     observer.observe(node);
//     return () => observer.disconnect();
//   }, []);

//   // Count-up animation for the About stats
//   useEffect(() => {
//     if (!aboutVisible) return;

//     const reduceMotion = window.matchMedia(
//       "(prefers-reduced-motion: reduce)",
//     ).matches;

//     if (reduceMotion) {
//       setStatValues(aboutStats.map((stat) => stat.value));
//       return;
//     }

//     const duration = 1800;
//     const startTime = performance.now();
//     let frame;

//     const tick = (now) => {
//       const progress = Math.min((now - startTime) / duration, 1);
//       const eased = 1 - Math.pow(1 - progress, 3);
//       setStatValues(aboutStats.map((stat) => Math.round(stat.value * eased)));
//       if (progress < 1) frame = requestAnimationFrame(tick);
//     };

//     frame = requestAnimationFrame(tick);
//     return () => cancelAnimationFrame(frame);
//   }, [aboutVisible]);

//   const previousReview = () =>
//     setActiveReview(
//       (current) => (current - 1 + reviews.length) % reviews.length,
//     );
//   const nextReview = () =>
//     setActiveReview((current) => (current + 1) % reviews.length);

//   // Auto-rotate reviews (pauses on hover/focus)
//   useEffect(() => {
//     if (reviewsPaused) return;

//     const interval = window.setInterval(() => {
//       setActiveReview((current) => (current + 1) % reviews.length);
//     }, 6000);

//     return () => window.clearInterval(interval);
//   }, [reviewsPaused]);

//   // Auto-rotate projects (pauses on hover/focus)
//   useEffect(() => {
//     if (projectsPaused) return;

//     const timer = window.setInterval(() => {
//       setProjectPage((current) => (current + 1) % totalProjectPages);
//     }, 3000);

//     return () => window.clearInterval(timer);
//   }, [projectsPaused, totalProjectPages]);

//   return (
//     <main>
//       {/* HERO SECTION */}
//       <HeroSection />
//       <AboutSection />

//       {/* OUR TEAM SECTION */}
//       <section
//         id="team"
//         className="relative overflow-hidden bg-background px-3 py-20 sm:px-5 sm:py-24 lg:px-8 lg:py-28"
//       >
//         {/* Background effects */}
//         <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-primary/10 blur-[100px]" />
//         <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-cyan-400/10 blur-[100px]" />

//         <div className="relative mx-auto w-full max-w-[1600px]">
//           {/* Section heading */}
//           <div className="mx-auto mb-14 max-w-3xl text-center">
//             <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
//               The People Behind Our Work
//             </span>

//             <h2 className="mt-5 text-4xl font-black tracking-tight text-text sm:text-5xl lg:text-6xl">
//               Meet Our{" "}
//               <span className="bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
//                 Team.
//               </span>
//             </h2>

//             <p className="mt-5 text-base leading-8 text-text/60 sm:text-lg">
//               We bring creativity, technical expertise, and a passion for
//               innovation together to build digital experiences that matter.
//             </p>
//           </div>

//           {/* Team cards */}
//           <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
//             {teamMembers.map((member, index) => (
//               <article
//                 key={member.name}
//                 className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-text/10 bg-card transition-all duration-300 active:scale-[0.99] active:border-primary/50 hover:-translate-y-2 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10"
//               >
//                 {/* Profile image */}
//                 <div className="relative h-72 overflow-hidden bg-background sm:h-80">
//                   <img
//                     src={member.image}
//                     alt={`${member.name} profile`}
//                     loading="lazy"
//                     className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 group-active:scale-105"
//                   />

//                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

//                   {/* Member number */}
//                   <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
//                     TEAM MEMBER {String(index + 1).padStart(2, "0")}
//                   </span>

//                   {/* Name on image */}
//                   <div className="absolute bottom-5 left-5 right-5">
//                     <h3 className="text-2xl font-extrabold text-white sm:text-3xl">
//                       {member.name}
//                     </h3>

//                     <p className="mt-2 text-sm font-semibold text-cyan-300">
//                       {member.role}
//                     </p>
//                   </div>
//                 </div>

//                 {/* Member details */}
//                 <div className="flex flex-1 flex-col p-6 sm:p-7">
//                   <p className="flex-1 text-sm leading-7 text-text/60 sm:text-base">
//                     {member.description}
//                   </p>

//                   {/* Skills */}
//                   <div className="mt-6">
//                     <h4 className="text-xs font-bold uppercase tracking-widest text-text/40">
//                       Expertise
//                     </h4>

//                     <div className="mt-3 flex flex-wrap gap-2">
//                       {member.skills.map((skill) => (
//                         <span
//                           key={skill}
//                           className="rounded-lg border border-text/10 bg-background px-3 py-2 text-xs font-medium text-text/70"
//                         >
//                           {skill}
//                         </span>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Bottom accent */}
//                   <div className="mt-6 flex items-center justify-between border-t border-text/10 pt-5">
//                     <span className="text-sm font-bold text-text transition group-hover:text-primary">
//                       {index === 0
//                         ? "Leadership & Development"
//                         : "Our Expertise"}
//                     </span>

//                     <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-lg text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white group-active:bg-primary group-active:text-white">
//                       ↗
//                     </span>
//                   </div>
//                 </div>
//               </article>
//             ))}
//           </div>

//           {/* Team message */}
//           <div className="mt-12 rounded-3xl border border-text/10 bg-card p-7 text-center sm:p-10">
//             <h3 className="text-2xl font-extrabold text-text sm:text-3xl">
//               Great Solutions Start with Great Ideas.
//             </h3>

//             <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-text/60 sm:text-base">
//               We believe in collaboration, continuous learning, and building
//               technology that creates real value. Together, we turn challenges
//               into opportunities.
//             </p>

//             <a
//               href="#contact"
//               className="mt-7 inline-flex items-center justify-center gap-3 rounded-xl bg-primary px-7 py-4 font-bold text-white shadow-lg shadow-primary/20 transition-all duration-300 active:scale-95 hover:-translate-y-1 hover:bg-primary/90"
//             >
//               Work With Our Team
//               <span aria-hidden="true">↗</span>
//             </a>
//           </div>
//         </div>
//       </section>

//       {/* ================= FEATURED PROJECTS ================= */}
//       <section
//         id="projects"
//         className="relative overflow-hidden bg-background px-4 py-24 sm:px-2 lg:px-10 lg:py-32"
//       >
//         <div className="mx-auto w-full max-w-[1600px]">
//           {/* Section heading */}
//           <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
//             <div className="max-w-2xl">
//               <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
//                 Our Portfolio
//               </span>

//               <h2 className="mt-5 text-4xl font-black tracking-tight text-text sm:text-5xl lg:text-6xl">
//                 Featured{" "}
//                 <span className="bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
//                   Projects.
//                 </span>
//               </h2>

//               <p className="mt-5 max-w-xl text-base leading-8 text-text/60 sm:text-lg">
//                 A selection of digital experiences, creative ideas, and software
//                 solutions built with technology and purpose.
//               </p>
//             </div>

//             {/* Carousel controls */}
//             <div className="flex items-center gap-3">
//               <span className="mr-2 text-sm font-medium text-text/50">
//                 Explore our work
//               </span>

//               <button
//                 type="button"
//                 onClick={() =>
//                   setProjectPage(
//                     (current) =>
//                       (current - 1 + totalProjectPages) % totalProjectPages,
//                   )
//                 }
//                 aria-label="Previous projects"
//                 className="flex h-12 w-12 items-center justify-center rounded-full border border-text/10 bg-card text-text transition hover:border-primary hover:bg-primary hover:text-white"
//               >
//                 <ChevronLeft size={21} />
//               </button>

//               <button
//                 type="button"
//                 onClick={() =>
//                   setProjectPage((current) => (current + 1) % totalProjectPages)
//                 }
//                 aria-label="Next projects"
//                 className="flex h-12 w-12 items-center justify-center rounded-full border border-text/10 bg-card text-text transition hover:border-primary hover:bg-primary hover:text-white"
//               >
//                 <ChevronRight size={21} />
//               </button>
//             </div>
//           </div>

//           {/* Project cards */}
//           <div
//             onMouseEnter={() => setProjectsPaused(true)}
//             onMouseLeave={() => setProjectsPaused(false)}
//             onFocusCapture={() => setProjectsPaused(true)}
//             onBlurCapture={(event) => {
//               if (!event.currentTarget.contains(event.relatedTarget)) {
//                 setProjectsPaused(false);
//               }
//             }}
//             className="grid grid-cols-1 items-stretch gap-7 md:grid-cols-2 xl:grid-cols-3"
//           >
//             {visibleProjects.map((project, index) => (
//               <a
//                 key={project.title}
//                 href={project.liveUrl}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 aria-label={`View live ${project.title} website`}
//                 className="group flex h-full flex-col overflow-hidden rounded-3xl border border-text/10 bg-card transition duration-500 hover:-translate-y-2 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10"
//               >
//                 {/* Project image */}
//                 <div className="relative h-56 overflow-hidden bg-slate-900 sm:h-64">
//                   <img
//                     src={project.image}
//                     alt={`${project.title} project preview`}
//                     loading="lazy"
//                     className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
//                   />

//                   <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />

//                   <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
//                     {project.category}
//                   </span>

//                   <span className="absolute bottom-5 right-5 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-primary text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
//                     <ExternalLink size={19} />
//                   </span>
//                 </div>

//                 {/* Project details */}
//                 <div className="flex flex-1 flex-col p-6 sm:p-7">
//                   <div className="flex items-start justify-between gap-3">
//                     <h3 className="text-2xl font-bold text-text transition group-hover:text-primary">
//                       {project.title}
//                     </h3>

//                     <span className="text-sm font-bold text-primary">
//                       {String(
//                         projectPage * projectsPerPage + index + 1,
//                       ).padStart(2, "0")}
//                     </span>
//                   </div>

//                   <p className="mt-4 flex-1 text-sm leading-7 text-text/60 sm:text-base">
//                     {project.description}
//                   </p>

//                   {/* Technologies */}
//                   <div className="mt-6 flex flex-wrap gap-2">
//                     {project.technologies.map((technology) => (
//                       <span
//                         key={technology}
//                         className="rounded-lg border border-text/10 bg-background px-3 py-2 text-xs font-medium text-text/70"
//                       >
//                         {technology}
//                       </span>
//                     ))}
//                   </div>

//                   {/* Live website link */}
//                   <div className="mt-7 flex items-center justify-between border-t border-text/10 pt-5">
//                     <span className="text-sm font-bold text-text transition group-hover:text-primary">
//                       View Live Website
//                     </span>

//                     <ArrowUpRight
//                       size={20}
//                       className="text-primary transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
//                     />
//                   </div>
//                 </div>
//               </a>
//             ))}
//           </div>

//           {/* Carousel indicators */}
//           <div className="mt-10 flex items-center justify-center gap-3">
//             {Array.from({ length: totalProjectPages }).map((_, index) => (
//               <button
//                 key={index}
//                 type="button"
//                 onClick={() => setProjectPage(index)}
//                 aria-label={`Show project group ${index + 1}`}
//                 aria-current={projectPage === index ? "true" : undefined}
//                 className={`h-2.5 rounded-full transition-all duration-300 ${
//                   projectPage === index
//                     ? "w-9 bg-primary"
//                     : "w-2.5 bg-text/20 hover:bg-primary/50"
//                 }`}
//               />
//             ))}
//           </div>

//           <p className="mt-4 text-center text-sm text-text/40">
//             Showing {projectPage * projectsPerPage + 1}–
//             {Math.min(
//               projectPage * projectsPerPage + projectsPerPage,
//               featuredProjects.length,
//             )}{" "}
//             of {featuredProjects.length} projects
//           </p>
//         </div>
//       </section>
//       {/* ================= END FEATURED PROJECTS ================= */}

//       {/* OUR SERVICES SECTION */}
//       <section
//         id="services"
//         className="relative overflow-hidden bg-background px-3 py-20 sm:px-5 sm:py-24 lg:px-8 lg:py-28"
//       >
//         {/* Background glow */}
//         <div className="pointer-events-none absolute -left-32 top-32 h-72 w-72 rounded-full bg-primary/10 blur-[100px]" />
//         <div className="pointer-events-none absolute -right-32 bottom-20 h-72 w-72 rounded-full bg-cyan-400/10 blur-[100px]" />

//         <div className="relative mx-auto w-full max-w-[1600px]">
//           {/* Section heading */}
//           <div className="mx-auto mb-14 max-w-3xl text-center">
//             <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
//               What We Do
//             </span>

//             <h2 className="mt-5 text-4xl font-black tracking-tight text-text sm:text-5xl lg:text-6xl">
//               Our{" "}
//               <span className="bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
//                 Services.
//               </span>
//             </h2>

//             <p className="mt-5 text-base leading-8 text-text/60 sm:text-lg">
//               We deliver creative, reliable, and innovative digital solutions
//               that help businesses grow and turn ambitious ideas into reality.
//             </p>
//           </div>

//           {/* Services grid */}
//           <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
//             {services.map((service) => (
//               <article
//                 key={service.number}
//                 className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-text/10 bg-card p-6 transition-all duration-300 active:scale-[0.98] active:border-primary/50 active:shadow-lg hover:-translate-y-2 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 sm:rounded-3xl sm:p-7 lg:p-8"
//               >
//                 {/* Hover accent */}
//                 <div className="absolute left-0 top-0 h-1 w-0 bg-gradient-to-r from-primary to-cyan-400 transition-all duration-500 group-hover:w-full" />

//                 {/* Card header */}
//                 <div className="flex items-start justify-between">
//                   <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/10 bg-primary/10 text-3xl transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20 group-active:scale-110 group-active:bg-primary/20">
//                     {service.icon}
//                   </div>

//                   <span className="text-sm font-bold tracking-widest text-text/25 transition group-hover:text-primary">
//                     {service.number}
//                   </span>
//                 </div>

//                 {/* Card content */}
//                 <h3 className="mt-7 text-xl font-bold text-text transition group-hover:text-primary sm:text-2xl">
//                   {service.title}
//                 </h3>

//                 <p className="mt-4 flex-1 text-sm leading-7 text-text/60 sm:text-base">
//                   {service.description}
//                 </p>

//                 {/* Technology tags */}
//                 <div className="mt-6 flex flex-wrap gap-2">
//                   {service.tags.map((tag) => (
//                     <span
//                       key={tag}
//                       className="rounded-lg border border-text/10 bg-background px-3 py-2 text-xs font-medium text-text/60"
//                     >
//                       {tag}
//                     </span>
//                   ))}
//                 </div>

//                 {/* Contact link */}
//                 <a
//                   href="#contact"
//                   aria-label={`Discuss our ${service.title} service`}
//                   className="mt-7 flex items-center justify-between border-t border-text/10 pt-5 text-sm font-bold text-text transition hover:text-primary"
//                 >
//                   <span>Discuss This Service</span>

//                   <span className="text-xl text-primary transition duration-300 group-hover:translate-x-1">
//                     ↗
//                   </span>
//                 </a>
//               </article>
//             ))}
//           </div>

//           {/* Bottom call to action */}
//           <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl border border-text/10 bg-card p-6 sm:rounded-3xl sm:p-8 md:flex-row lg:p-10">
//             <div>
//               <h3 className="text-2xl font-extrabold text-text sm:text-3xl">
//                 Have a project in mind?
//               </h3>

//               <p className="mt-3 max-w-2xl text-sm leading-7 text-text/60 sm:text-base">
//                 Let's discuss your ideas and explore how we can turn them into a
//                 practical digital solution.
//               </p>
//             </div>

//             <a
//               href="#contact"
//               className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 font-bold text-white shadow-lg shadow-primary/20 transition duration-300 hover:-translate-y-1 hover:bg-primary/90"
//             >
//               Start a Project
//               <span aria-hidden="true">↗</span>
//             </a>
//           </div>
//         </div>
//       </section>

//       {/* CLIENT REVIEWS SECTION */}
//       <section
//         id="reviews"
//         aria-label="Client testimonials"
//         className="relative overflow-hidden bg-background px-4 py-20 sm:py-24 lg:py-28"
//         onMouseEnter={() => setReviewsPaused(true)}
//         onMouseLeave={() => setReviewsPaused(false)}
//         onFocusCapture={() => setReviewsPaused(true)}
//         onBlurCapture={() => setReviewsPaused(false)}
//       >
//         <div className="relative mx-auto max-w-7xl">
//           {/* Previous arrow */}
//           <button
//             type="button"
//             onClick={previousReview}
//             aria-label="Previous review"
//             className="absolute left-0 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-text/5 text-text transition hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:h-12 sm:w-12"
//           >
//             <ChevronLeft size={22} />
//           </button>

//           {/* Next arrow */}
//           <button
//             type="button"
//             onClick={nextReview}
//             aria-label="Next review"
//             className="absolute right-0 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-text/5 text-text transition hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:h-12 sm:w-12"
//           >
//             <ChevronRight size={22} />
//           </button>

//           {/* Slides: stacked in one grid cell so height fits the tallest review */}
//           <div className="mx-auto max-w-6xl grid max-w-3xl px-14 sm:px-16">
//             {reviews.map((review, index) => {
//               const isActive = index === activeReview;

//               return (
//                 <figure
//                   key={review.id}
//                   aria-hidden={!isActive}
//                   className={`col-start-1 row-start-1 flex flex-col items-center text-center transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${
//                     isActive ? "opacity-100" : "pointer-events-none opacity-0"
//                   }`}
//                 >
//                   <img
//                     src={review.image}
//                     alt={review.name}
//                     onError={(event) => {
//                       event.currentTarget.onerror = null;
//                       event.currentTarget.src = avatarFallback;
//                     }}
//                     className="h-24 w-24 rounded-full object-cover ring-2 ring-primary/20"
//                   />

//                   <blockquote className="mt-8 font-serif text-xl leading-9 text-text sm:text-2xl sm:leading-10">
//                     “{review.message}”
//                   </blockquote>

//                   <figcaption className="mt-8">
//                     <p className="text-base font-semibold text-text">
//                       {review.name}
//                     </p>
//                     <p className="mt-1 text-sm text-text/60">{review.role}</p>
//                   </figcaption>
//                 </figure>
//               );
//             })}
//           </div>

//           {/* More reviews button */}
//           <div className="mt-14 flex justify-center">
//             <a
//               href="#contact"
//               className="rounded-lg border border-text/10 bg-card px-7 py-3.5 text-sm font-semibold text-text transition duration-300 hover:border-primary hover:bg-primary hover:text-white"
//             >
//               More reviews
//             </a>
//           </div>
//         </div>
//       </section>

//       {/* LET'S TALK SECTION */}

//       <section
//         id="contact"
//         className="relative overflow-hidden border-t border-white/10 px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
//       >
//         <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-8 lg:grid-cols-3 lg:gap-12">
//           {/* COLUMN 1: LET'S TALK */}
//           <div className="flex flex-col items-start">
//             <div className="mb-5 flex items-center gap-2">
//               <span className="relative flex h-2.5 w-2.5">
//                 <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
//                 <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
//               </span>

//               <span className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-400">
//                 Available for opportunities
//               </span>
//             </div>

//             <h2 className="mb-5 text-4xl font-bold leading-tight tracking-tight text-text transition-colors duration-300 sm:text-5xl lg:text-6xl">
//               Let's
//               <br />
//               <span className="text-primary">Collaborate.</span>
//             </h2>

//             <p className="mb-7 max-w-md text-base leading-7 text-text/65">
//               Have a project in mind? We're open to new projects,
//               collaborations, and opportunities to build something meaningful
//               with technology.
//             </p>

//             {/* WhatsApp conversation button */}
//             <a
//               href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
//                 "Hi Alexander, I'd like to talk about a project.",
//               )}`}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="group inline-flex items-center gap-3 border-b border-primary pb-2 text-sm font-semibold text-text transition-all duration-300 hover:gap-4 hover:text-primary"
//             >
//               Start a Conversation
//               <span
//                 aria-hidden="true"
//                 className="inline-block text-lg text-primary transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
//               >
//                 ↗
//               </span>
//             </a>
//           </div>

//           {/* COLUMN 2: CONTACT DETAILS */}
//           <div className="flex flex-col items-start md:pl-4 lg:pl-0">
//             <h3 className="mb-7 text-xs font-semibold uppercase tracking-[0.25em] text-text/45">
//               Contact Information
//             </h3>

//             <div className="group mb-7">
//               <p className="mb-2 text-xs text-text/45 transition-colors duration-300 group-hover:text-primary">
//                 Email
//               </p>

//               <a
//                 href="mailto:chukwukaezenweani2@gmail.com"
//                 className="break-all text-sm text-text transition-all duration-300 hover:translate-x-1 hover:text-primary sm:text-base"
//               >
//                 chukwukaezenweani2@gmail.com
//               </a>
//             </div>

//             <div className="group mb-7">
//               <p className="mb-2 text-xs text-text/45 transition-colors duration-300 group-hover:text-primary">
//                 WhatsApp
//               </p>

//               <a
//                 href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
//                   "Hi Alexander, I'd like to talk about a project.",
//                 )}`}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 aria-label="Contact Alexander on WhatsApp"
//                 className="inline-flex items-center gap-2 text-sm text-text transition-all duration-300 hover:translate-x-1 hover:text-primary sm:text-base"
//               >
//                 {whatsappDisplay}
//               </a>
//             </div>

//             <div className="group mb-7">
//               <p className="mb-2 text-xs text-text/45 transition-colors duration-300 group-hover:text-primary">
//                 Location
//               </p>

//               <p className="text-sm text-text transition-transform duration-300 group-hover:translate-x-1 sm:text-base">
//                 Abuja, Nigeria
//               </p>
//             </div>

//             <div>
//               <p className="mb-4 text-xs text-text/45">Connect with us</p>

//               <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
//                 <a
//                   href="https://github.com/1ECA1"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-text/75 transition-all duration-300 hover:-translate-y-0.5 hover:text-primary"
//                 >
//                   GitHub
//                 </a>

//                 <a
//                   href="https://www.linkedin.com/"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-text/75 transition-all duration-300 hover:-translate-y-0.5 hover:text-primary"
//                 >
//                   LinkedIn
//                 </a>

//                 <a
//                   href="https://www.instagram.com/"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-text/75 transition-all duration-300 hover:-translate-y-0.5 hover:text-primary"
//                 >
//                   Instagram
//                 </a>

//                 <a
//                   href={xProfileUrl}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-text/75 transition-all duration-300 hover:-translate-y-0.5 hover:text-primary"
//                 >
//                   X
//                 </a>

//                 <a
//                   href={`https://wa.me/${whatsappNumber}`}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-text/75 transition-all duration-300 hover:-translate-y-0.5 hover:text-primary"
//                 >
//                   WhatsApp
//                 </a>
//               </div>
//             </div>
//           </div>

//           {/* COLUMN 3: HOW I PLAN A BUILD */}
//           <div className="relative md:col-span-2 lg:col-span-1">
//             <div className="pointer-events-none absolute -right-10 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-primary/15 blur-[90px]" />

//             <div className="relative rounded-3xl border border-text/10 bg-card/80 p-6 backdrop-blur-md transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 sm:p-7">
//               <h3 className="text-xl font-bold text-text sm:text-2xl">
//                 How I plan a build
//               </h3>

//               <ol className="relative mt-7 space-y-5">
//                 {/* Vertical connector line */}
//                 <span
//                   aria-hidden="true"
//                   className="absolute bottom-5 left-[19px] top-5 w-px bg-gradient-to-b from-primary/60 via-primary/25 to-transparent"
//                 />

//                 {buildProcess.map((step, index) => {
//                   const Icon = step.icon;

//                   return (
//                     <li
//                       key={step.title}
//                       className="group relative flex gap-4 rounded-xl p-2 transition-all duration-300 hover:translate-x-1 hover:bg-primary/5"
//                     >
//                       <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-card text-primary transition-all duration-300 group-hover:scale-110 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
//                         <Icon size={18} />
//                       </span>

//                       <div className="pt-0.5">
//                         <h4 className="text-sm font-bold text-text transition-colors duration-300 group-hover:text-primary sm:text-base">
//                           <span className="mr-1.5 text-primary">
//                             {index + 1}.
//                           </span>
//                           {step.title}
//                         </h4>

//                         <p className="mt-1 text-sm leading-6 text-text/60">
//                           {step.text}
//                         </p>
//                       </div>
//                     </li>
//                   );
//                 })}
//               </ol>
//             </div>
//           </div>
//         </div>

//         {/* BOTTOM FOOTER LINE */}
//         <div className="mx-auto mt-14 flex w-full max-w-[1600px] flex-col justify-between gap-3 border-t border-white/10 pt-5 text-xs text-text/45 sm:flex-row sm:items-center">
//           <p>© {new Date().getFullYear()} ALEXONE Digital Solutions.</p>

//           <p className="transition-colors duration-300 hover:text-primary">
//             Designed & developed with purpose.
//           </p>
//         </div>
//       </section>

//     </main>
//   );
// }

import { HeroSection, AboutSection } from "../components/HeroAbout";
// import alexImage from "../assets/alex-represnt.png";
import alexImage from "../assets/alexander-profile.png";
import { useEffect, useRef, useState } from "react";
import NetworkBackground from "../components/NetworkBackground";
import ObiefunaOkezie from "../assets/obiefuna-okezie.jpeg";
import alAmeenImage from "../assets/al-ameen-abdul-azeez.png";
import Alytics from "../assets/alytics.jpeg"


import {
  ArrowDown,
  ArrowRight,
  Sparkles,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  GraduationCap,
  Pencil,
  CarFront,
  Plane,
  TrendingUp,
  Briefcase,
  ShoppingCart,
  Landmark,
  CreditCard,
  Clock,
  Search,
  Network,
  ListChecks,
  GitBranch,
  FlaskConical,
  Rocket,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const whatsappNumber = "2348122314775";
const whatsappDisplay = "+234 812 231 4775";
const xProfileUrl = "https://x.com/your_username";

const buildProcess = [
  {
    icon: Search,
    title: "Understand the problem",
    text: 'Write down who it\'s for, what it must do, and what "done" looks like before touching code.',
  },
  {
    icon: Network,
    title: "Design before you build",
    text: "Sketch the screens, the database tables, and the API endpoints. Fixing a diagram is faster than fixing code.",
  },
  {
    icon: ListChecks,
    title: "Break it into small tasks",
    text: "Split the work into tasks of a few hours each and list the must-haves first, so a working version comes early.",
  },
  {
    icon: GitBranch,
    title: "Build one feature at a time",
    text: "Finish each feature end to end (UI, API, database) on its own Git branch before starting the next.",
  },
  {
    icon: FlaskConical,
    title: "Test as you go",
    text: "Check each feature when it's built, with API tests and a quick manual run, so bugs never pile up.",
  },
  {
    icon: Rocket,
    title: "Ship, then improve",
    text: "Deploy early, collect feedback, and fix or refine in short cycles instead of one big release.",
  },
];

const reviews = [
  {
    id: 1,
    name: "Client Name",
    role: "Business Owner",
    image: "/images/client-1.jpg",
    message:
      "Yesterday I attended my first event with lace Amis and I absolutely loved it. we had a tea ceremony at the beautiful hotel Palace and all the girls I met were super nice, with similar backgrounds and interesting experiences to share",
  },
  {
    id: 2,
    name: "Obiefuna Okezie",
    role: "Managing Directorat Real Estate Consult & Design Ltd",
    image: ObiefunaOkezie,
    message:
      "ALEXONE Digital Solutions delivered excellent service, demonstrating professionalism, creativity, and technical expertise. I appreciate their commitment to quality and would gladly recommend their services.",
  },
  {
    id: 3,
    name: "10alytics.io Global Hackathon",
    role: "Entrepreneur",
    image: Alytics,
    message:
      "ALEXONE Digital Solutions demonstrated impressive creativity and technical expertise in developing Health Resilience AI. Their commitment to innovation, quality, and delivering practical digital solutions was evident throughout the project. I highly recommend their services.",
  },
];

// Shown automatically if a review image file is missing
const avatarFallback =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><rect width="44" height="44" fill="#94a3b8"/><circle cx="22" cy="17" r="8" fill="#e2e8f0"/><path d="M6 44c0-10 7-16 16-16s16 6 16 16z" fill="#e2e8f0"/></svg>',
  );

const technologies = [
  "React",
  "JavaScript",
  "Node.js",
  "MongoDB",
  "Python",
  "Django",
];

const teamMembers = [
  {
    name: "Alexander Chukwuka",
    role: "Founder & Lead Full-Stack Developer",
    image: alexImage,
    description:
      "Founder of ALEXONE Digital Solutions, building modern websites, full-stack applications, business platforms, and digital solutions. I work across frontend development, backend engineering, database design, and deployment to turn ideas into reliable digital products.",
    skills: [
      "React",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Django",
      "Python",
      "REST APIs",
    ],
    initials: "AC",
  },
 {
  name: "Al-ameen ABDUL-AZEEZ",
  role: "UI/UX Designer",
  category: "Creative Team Member",
  image: alAmeenImage,
  description:
    "A creative team member focused on designing intuitive, engaging, and user-friendly digital experiences.",
  skills: ["UI/UX Design", "User Interface Design", "User Experience Design"],
  initials: "AA",
},
  {
    name: "Technical Team Member",
    role: "Software Developer",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=85",
    description:
      "Building dependable application features, backend services, and integrations to support business growth.",
    skills: ["APIs", "Databases", "JavaScript"],
    initials: "TD",
  },
];

const services = [
  {
    number: "01",
    icon: "🌐",
    title: "Web Development",
    description:
      "We create modern, responsive, and high-performance websites that communicate your brand and deliver excellent user experiences.",
    tags: ["React", "JavaScript", "Tailwind CSS"],
  },
  {
    number: "02",
    icon: "💻",
    title: "Full-Stack Development",
    description:
      "We build complete web applications with interactive frontends, reliable backends, secure APIs, and database integration.",
    tags: ["MERN Stack", "REST APIs", "Backend"],
  },
  {
    number: "03",
    icon: "🏫",
    title: "School Management Systems",
    description:
      "We develop digital school solutions for student records, attendance, examinations, results, payments, and school administration.",
    tags: ["Education", "Automation", "Management"],
  },
  {
    number: "04",
    icon: "🎨",
    title: "UI/UX Design",
    description:
      "We design attractive, intuitive, and user-friendly interfaces that make digital products easier and more enjoyable to use.",
    tags: ["User Experience", "Responsive UI", "Prototyping"],
  },
  {
    number: "05",
    icon: "🗄️",
    title: "Database & Backend",
    description:
      "We create structured databases, dependable server-side systems, and APIs to support secure and efficient applications.",
    tags: ["Django", "Node.js", "PostgreSQL"],
  },
  {
    number: "06",
    icon: "⚙️",
    title: "Custom Software Solutions",
    description:
      "We develop tailored software applications that streamline business processes, reduce repetitive work, and solve practical problems.",
    tags: ["Business Tools", "Automation", "Integration"],
  },
];

const heroLeftServices = [
  { icon: GraduationCap, line1: "School", line2: "Websites" },
  { icon: Pencil, line1: "Blog", line2: "Website" },
  { icon: Plane, line1: "Travel", line2: "Agency" },
  { icon: TrendingUp, line1: "Investment", line2: "Website" },
];

const heroRightServices = [
  { icon: Briefcase, line1: "Portfolio", line2: "Website" },
  { icon: ShoppingCart, line1: "E-commerce", line2: "Website" },
  { icon: Landmark, line1: "Online", line2: "Banking" },
  { icon: CreditCard, line1: "Payment", line2: "Gateway" },
];

function HeroServiceCard({ item, side, index, linked }) {
  const Icon = item.icon;
  const isLeft = side === "left";
  const globalIndex = isLeft ? index : index + 4;

  return (
    <div
      style={{ "--i": index, "--g": globalIndex }}
      className={`${
        isLeft ? "hero-card-left" : "hero-card-right"
      } group relative flex flex-col items-center justify-center gap-1 rounded-lg border border-primary/50 bg-card/80 p-1.5 text-center text-primary backdrop-blur-md transition-colors duration-300 hover:border-primary hover:bg-primary/10 sm:flex-row sm:justify-start sm:gap-2.5 sm:rounded-xl sm:p-2.5 sm:text-left md:gap-3 md:p-3 lg:gap-2.5 lg:p-2.5 2xl:gap-3 2xl:p-3`}
    >
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-text text-background transition-transform duration-300 group-hover:scale-110 sm:h-8 sm:w-8 md:h-10 md:w-10 lg:h-8 lg:w-8 2xl:h-10 2xl:w-10">
        <Icon className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 lg:h-4 lg:w-4 2xl:h-5 2xl:w-5" />
      </span>

      <span className="text-[9px] font-semibold leading-[1.15] text-text sm:text-[11px] md:text-sm lg:text-[11px] 2xl:text-sm">
        {item.line1}
        <br />
        {item.line2}
      </span>

      {linked && (
        <span
          aria-hidden="true"
          className={`hero-link ${isLeft ? "hero-link-left" : "hero-link-right"}`}
        />
      )}
    </div>
  );
}

const aboutStats = [
  { value: 3, label: "Years experience" },
  { value: 0, label: "Projects completed" },
  { value: 20, label: "Happy clients" },
];

export default function Home() {
  // Hooks must live INSIDE the component
  const [activeReview, setActiveReview] = useState(0);
  // const [reviewsPaused, setReviewsPaused] = useState(false);
  const aboutRef = useRef(null);
  const [aboutVisible, setAboutVisible] = useState(false);
  const [statValues, setStatValues] = useState(aboutStats.map(() => 0));

  // Projects are loaded only from the admin-managed backend.
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [projectsError, setProjectsError] = useState("");
  const [projectPage, setProjectPage] = useState(0);
  const [projectsPaused, setProjectsPaused] = useState(false);

  const projectsPerPage = 3;
  const totalProjectPages = Math.max(
    1,
    Math.ceil(featuredProjects.length / projectsPerPage),
  );

  const visibleProjects = featuredProjects.slice(
    projectPage * projectsPerPage,
    projectPage * projectsPerPage + projectsPerPage,
  );

  // Fetch published projects from the public projects API.
  useEffect(() => {
    let cancelled = false;

    async function loadProjects() {
      try {
        const response = await fetch(`${API_URL}/api/projects`);
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Unable to load projects.");
        }

        const projects = Array.isArray(data.projects) ? data.projects : [];

        if (!cancelled) {
          setFeaturedProjects(
            projects.map((project) => ({
              ...project,
              category: project.category || "Web Development",
              technologies: Array.isArray(project.technologies)
                ? project.technologies
                    .flatMap((technology) => String(technology).split(","))
                    .map((technology) => technology.trim())
                    .filter(Boolean)
                : [],
            })),
          );
          setProjectPage(0);
        }
      } catch (error) {
        if (!cancelled) {
          setProjectsError(error.message || "Unable to load projects.");
        }
      } finally {
        if (!cancelled) {
          setProjectsLoading(false);
        }
      }
    }

    loadProjects();

    return () => {
      cancelled = true;
    };
  }, []);

  // Start About animations when the section scrolls into view
  useEffect(() => {
    const node = aboutRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAboutVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Count-up animation for the About stats
  useEffect(() => {
    if (!aboutVisible) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      setStatValues(aboutStats.map((stat) => stat.value));
      return;
    }

    const duration = 1800;
    const startTime = performance.now();
    let frame;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setStatValues(aboutStats.map((stat) => Math.round(stat.value * eased)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [aboutVisible]);

  const previousReview = () =>
    setActiveReview(
      (current) => (current - 1 + reviews.length) % reviews.length,
    );
  const nextReview = () =>
    setActiveReview((current) => (current + 1) % reviews.length);

  // // Auto-rotate reviews (pauses on hover/focus)
  // useEffect(() => {
  //   if (reviewsPaused) return;

  //   const interval = window.setInterval(() => {
  //     setActiveReview((current) => (current + 1) % reviews.length);
  //   }, 6000);

  //   return () => window.clearInterval(interval);
  // }, [reviewsPaused]);

  // Automatically rotate testimonials every 3 seconds
  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveReview((current) => (current + 1) % reviews.length);
    }, 3000);

    return () => window.clearInterval(interval);
  }, []);

  // Auto-rotate projects (pauses on hover/focus)
  useEffect(() => {
    if (projectsPaused || totalProjectPages <= 1) return;

    const timer = window.setInterval(() => {
      setProjectPage((current) => (current + 1) % totalProjectPages);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [projectsPaused, totalProjectPages]);

  return (
    <main>
      {/* HERO SECTION */}
      <HeroSection />
      <AboutSection />

      {/* OUR TEAM SECTION */}
      <section
        id="team"
        className="relative overflow-hidden bg-background px-3 py-20 sm:px-5 sm:py-24 lg:px-8 lg:py-28"
      >
        {/* Background effects */}
        <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-primary/10 blur-[100px]" />
        <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-cyan-400/10 blur-[100px]" />

        <div className="relative mx-auto w-full max-w-[1600px]">
          {/* Section heading */}
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
              The People Behind Our Work
            </span>

            <h2 className="mt-5 text-4xl font-black tracking-tight text-text sm:text-5xl lg:text-6xl">
              Meet Our{" "}
              <span className="bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
                Team.
              </span>
            </h2>

            <p className="mt-5 text-base leading-8 text-text/60 sm:text-lg">
              We bring creativity, technical expertise, and a passion for
              innovation together to build digital experiences that matter.
            </p>
          </div>

          {/* Team cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member, index) => (
              <article
                key={member.name}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-text/10 bg-card transition-all duration-300 active:scale-[0.99] active:border-primary/50 hover:-translate-y-2 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10"
              >
                {/* Profile image */}
                <div className="relative h-72 overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 sm:h-80">
                  <img
                    src={member.image}
                    alt={`${member.name} profile`}
                    loading="lazy"
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                      member.name === "Alexander Chukwuka"
                        ? "object-contain object-bottom"
                        : "object-cover object-center"
                    }`}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

                  {/* Member number */}
                  <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                    TEAM MEMBER {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Name on image */}
                  <div className="absolute bottom-5 left-5 right-5">
                    <h3 className="text-2xl font-extrabold text-white sm:text-3xl">
                      {member.name}
                    </h3>

                    <p className="mt-2 text-sm font-semibold text-cyan-300">
                      {member.role}
                    </p>
                  </div>
                </div>

                {/* Member details */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="flex-1 text-sm leading-7 text-text/60 sm:text-base">
                    {member.description}
                  </p>

                  {/* Skills */}
                  <div className="mt-6">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-text/40">
                      Expertise
                    </h4>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {member.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-text/10 bg-background px-3 py-2 text-xs font-medium text-text/70"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom accent */}
                  <div className="mt-6 flex items-center justify-between border-t border-text/10 pt-5">
                    <span className="text-sm font-bold text-text transition group-hover:text-primary">
                      {index === 0
                        ? "Leadership & Development"
                        : "Our Expertise"}
                    </span>

                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-lg text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white group-active:bg-primary group-active:text-white">
                      ↗
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Team message */}
          <div className="mt-12 rounded-3xl border border-text/10 bg-card p-7 text-center sm:p-10">
            <h3 className="text-2xl font-extrabold text-text sm:text-3xl">
              Great Solutions Start with Great Ideas.
            </h3>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-text/60 sm:text-base">
              We believe in collaboration, continuous learning, and building
              technology that creates real value. Together, we turn challenges
              into opportunities.
            </p>

            <a
              href="#contact"
              className="mt-7 inline-flex items-center justify-center gap-3 rounded-xl bg-primary px-7 py-4 font-bold text-white shadow-lg shadow-primary/20 transition-all duration-300 active:scale-95 hover:-translate-y-1 hover:bg-primary/90"
            >
              Work With Our Team
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* ================= FEATURED PROJECTS ================= */}
      <section
        id="projects"
        className="relative isolate overflow-hidden bg-background px-4 py-24 sm:px-2 lg:px-10 lg:py-32"
      >

        {/* Animated projects background */}
<div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">

  {/* Moving blue grid */}
  <div className="projects-grid absolute inset-0" />

  {/* Blue ambient glow */}
  <div className="projects-glow absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

  <div className="projects-glow-delayed absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-cyan-400/10 blur-[120px]" />

  {/* Road and moving car */}
  <div className="absolute bottom-5 left-0 h-16 w-full">

    {/* Road line */}
    <div className="absolute bottom-5 left-0 h-px w-full bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

    {/* Moving road dashes */}
    <div className="projects-road absolute bottom-[19px] left-0 h-[2px] w-full" />

    {/* Animated car */}
    <div className="projects-car absolute bottom-5 left-0 text-blue-400">
      <CarFront
        size={48}
        strokeWidth={1.5}
        className="drop-shadow-[0_0_12px_rgba(59,130,246,0.9)]"
      />
    </div>
  </div>
</div>

        <div className="relative z-10 mx-auto w-full max-w-[1600px]">
          {/* Section heading */}
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
                Our Portfolio
              </span>

              <h2 className="mt-5 text-4xl font-black tracking-tight text-text sm:text-5xl lg:text-6xl">
                Featured{" "}
                <span className="bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
                  Projects.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-base leading-8 text-text/60 sm:text-lg">
                A selection of digital experiences, creative ideas, and software
                solutions built with technology and purpose.
              </p>
            </div>

            {/* Carousel controls */}
            <div className="flex items-center gap-3">
              <span className="mr-2 text-sm font-medium text-text/50">
                Explore our work
              </span>

              <button
                type="button"
                disabled={
                  projectsLoading ||
                  featuredProjects.length === 0 ||
                  totalProjectPages <= 1
                }
                onClick={() =>
                  setProjectPage(
                    (current) =>
                      (current - 1 + totalProjectPages) % totalProjectPages,
                  )
                }
                aria-label="Previous projects"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-text/10 bg-card text-text transition hover:border-primary hover:bg-primary hover:text-white"
              >
                <ChevronLeft size={21} />
              </button>

              <button
                type="button"
                disabled={
                  projectsLoading ||
                  featuredProjects.length === 0 ||
                  totalProjectPages <= 1
                }
                onClick={() =>
                  setProjectPage((current) => (current + 1) % totalProjectPages)
                }
                aria-label="Next projects"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-text/10 bg-card text-text transition hover:border-primary hover:bg-primary hover:text-white"
              >
                <ChevronRight size={21} />
              </button>
            </div>
          </div>

          {/* Project cards */}
          <div
            onMouseEnter={() => setProjectsPaused(true)}
            onMouseLeave={() => setProjectsPaused(false)}
            onFocusCapture={() => setProjectsPaused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setProjectsPaused(false);
              }
            }}
            className="grid grid-cols-1 items-stretch gap-7 md:grid-cols-2 xl:grid-cols-3"
          >
            {projectsLoading ? (
              <div className="col-span-full py-16 text-center text-text/60">
                Loading projects...
              </div>
            ) : projectsError ? (
              <div className="col-span-full py-16 text-center">
                <p className="font-semibold text-red-400">{projectsError}</p>
                <p className="mt-2 text-sm text-text/50">
                  Please check that the backend server is running.
                </p>
              </div>
            ) : featuredProjects.length === 0 ? (
              <div className="col-span-full py-16 text-center">
                <h3 className="text-xl font-bold text-text">
                  Projects coming soon.
                </h3>
                <p className="mt-2 text-sm text-text/50">
                  Published projects from our admin dashboard will appear here.
                </p>
              </div>
            ) : (
              visibleProjects.map((project, index) => (
                <a
                  key={project._id || project.title}
                  href={project.liveUrl || "#projects"}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View live ${project.title} website`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-text/10 bg-card transition duration-500 hover:-translate-y-2 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10"
                >
                  {/* Project image */}
                  <div className="relative h-56 overflow-hidden bg-slate-900 sm:h-64">
                    <img
                      src={project.image}
                      alt={`${project.title} project preview`}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />

                    <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                      {project.category}
                    </span>

                    <span className="absolute bottom-5 right-5 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-primary text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <ExternalLink size={19} />
                    </span>
                  </div>

                  {/* Project details */}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-2xl font-bold text-text transition group-hover:text-primary">
                        {project.title}
                      </h3>

{/* Animated background design */}
<div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
  {/* Floating blue light orbs */}
  <div className="projects-orb projects-orb-one" />
  <div className="projects-orb projects-orb-two" />
  <div className="projects-orb projects-orb-three" />

  {/* Moving diagonal light */}
  <div className="projects-light-beam" />

  {/* Subtle geometric pattern */}
  <div className="projects-pattern" />
</div> 

                      <span className="text-sm font-bold text-primary">
                        {String(
                          projectPage * projectsPerPage + index + 1,
                        ).padStart(2, "0")}
                      </span>
                    </div>

                    <p className="mt-4 flex-1 text-sm leading-7 text-text/60 sm:text-base">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-lg border border-text/10 bg-background px-3 py-2 text-xs font-medium text-text/70"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>

                    {/* Live website link */}
                    <div className="mt-7 flex items-center justify-between border-t border-text/10 pt-5">
                      <span className="text-sm font-bold text-text transition group-hover:text-primary">
                        View Live Website
                      </span>

                      <ArrowUpRight
                        size={20}
                        className="text-primary transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </div>
                  </div>
                </a>
              ))
            )}
          </div>

          {/* Carousel indicators */}
          {featuredProjects.length > projectsPerPage && (
            <div className="mt-10 flex items-center justify-center gap-3">
              {Array.from({ length: totalProjectPages }).map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setProjectPage(index)}
                  aria-label={`Show project group ${index + 1}`}
                  aria-current={projectPage === index ? "true" : undefined}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    projectPage === index
                      ? "w-9 bg-primary"
                      : "w-2.5 bg-text/20 hover:bg-primary/50"
                  }`}
                />
              ))}
            </div>
          )}

          {featuredProjects.length > 0 && (
            <p className="mt-4 text-center text-sm text-text/40">
              Showing {projectPage * projectsPerPage + 1}–
              {Math.min(
                projectPage * projectsPerPage + projectsPerPage,
                featuredProjects.length,
              )}{" "}
              of {featuredProjects.length} projects
            </p>
          )}
        </div>
      </section>
      {/* ================= END FEATURED PROJECTS ================= */}

      {/* OUR SERVICES SECTION */}
      <section
        id="services"
        className="relative overflow-hidden bg-background px-3 py-20 sm:px-5 sm:py-24 lg:px-8 lg:py-28"
      >
        {/* Background glow */}
        <div className="pointer-events-none absolute -left-32 top-32 h-72 w-72 rounded-full bg-primary/10 blur-[100px]" />
        <div className="pointer-events-none absolute -right-32 bottom-20 h-72 w-72 rounded-full bg-cyan-400/10 blur-[100px]" />

        <div className="relative mx-auto w-full max-w-[1600px]">
          {/* Section heading */}
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
              What We Do
            </span>

            <h2 className="mt-5 text-4xl font-black tracking-tight text-text sm:text-5xl lg:text-6xl">
              Our{" "}
              <span className="bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
                Services.
              </span>
            </h2>

            <p className="mt-5 text-base leading-8 text-text/60 sm:text-lg">
              We deliver creative, reliable, and innovative digital solutions
              that help businesses grow and turn ambitious ideas into reality.
            </p>
          </div>

          {/* Services grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {services.map((service) => (
              <article
                key={service.number}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-text/10 bg-card p-6 transition-all duration-300 active:scale-[0.98] active:border-primary/50 active:shadow-lg hover:-translate-y-2 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 sm:rounded-3xl sm:p-7 lg:p-8"
              >
                {/* Hover accent */}
                <div className="absolute left-0 top-0 h-1 w-0 bg-gradient-to-r from-primary to-cyan-400 transition-all duration-500 group-hover:w-full" />

                {/* Card header */}
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/10 bg-primary/10 text-3xl transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20 group-active:scale-110 group-active:bg-primary/20">
                    {service.icon}
                  </div>

                  <span className="text-sm font-bold tracking-widest text-text/25 transition group-hover:text-primary">
                    {service.number}
                  </span>
                </div>

                {/* Card content */}
                <h3 className="mt-7 text-xl font-bold text-text transition group-hover:text-primary sm:text-2xl">
                  {service.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-text/60 sm:text-base">
                  {service.description}
                </p>

                {/* Technology tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-text/10 bg-background px-3 py-2 text-xs font-medium text-text/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Contact link */}
                <a
                  href="#contact"
                  aria-label={`Discuss our ${service.title} service`}
                  className="mt-7 flex items-center justify-between border-t border-text/10 pt-5 text-sm font-bold text-text transition hover:text-primary"
                >
                  <span>Discuss This Service</span>

                  <span className="text-xl text-primary transition duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </a>
              </article>
            ))}
          </div>

          {/* Bottom call to action */}
          <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl border border-text/10 bg-card p-6 sm:rounded-3xl sm:p-8 md:flex-row lg:p-10">
            <div>
              <h3 className="text-2xl font-extrabold text-text sm:text-3xl">
                Have a project in mind?
              </h3>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-text/60 sm:text-base">
                Let's discuss your ideas and explore how we can turn them into a
                practical digital solution.
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 font-bold text-white shadow-lg shadow-primary/20 transition duration-300 hover:-translate-y-1 hover:bg-primary/90"
            >
              Start a Project
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* CLIENT REVIEWS SECTION */}

      {/* CLIENT REVIEWS SECTION */}
      <section
        id="reviews"
        aria-label="Client testimonials"
        className="relative overflow-hidden bg-background px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
      >
        {/* Animated background */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          {/* Large moving blue light */}
          <div className="testimonial-float absolute -left-40 top-10 h-96 w-96 rounded-full bg-blue-600/40 blur-[100px]" />

          {/* Large moving cyan light */}
          <div className="testimonial-float-delayed absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-cyan-400/30 blur-[120px]" />

          {/* Smaller floating light */}
          <div className="testimonial-float absolute left-1/3 top-1/2 h-64 w-64 rounded-full bg-indigo-500/20 blur-[100px]" />

          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
              backgroundSize: "45px 45px",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1600px]">
          {/* Section heading */}
          <div className="mb-12 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
              Testimonials
            </span>

            <h2 className="mt-3 text-3xl font-black uppercase tracking-tight text-text sm:text-4xl">
              What Clients Say
            </h2>

            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-primary" />

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-text/60 sm:text-base">
              Hear from people who have experienced our work and digital
              solutions.
            </p>
          </div>

          {/* Testimonial cards */}
          <div className="relative grid w-full min-h-[390px] grid-cols-1 gap-6 md:min-h-0 md:grid-cols-3">
            {reviews.map((review, index) => {
              const isActive = index === activeReview;

              return (
                <figure
                  key={review.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 flex flex-col items-center rounded-2xl border border-text/5 bg-card px-6 py-8 text-center shadow-lg shadow-black/5 transition-all duration-700 ease-in-out motion-reduce:transition-none md:relative md:inset-auto md:translate-x-0 md:opacity-100 md:pointer-events-auto md:rounded-xl md:px-6 md:py-9 ${
                    isActive
                      ? "translate-x-0 opacity-100"
                      : "pointer-events-none translate-x-10 opacity-0"
                  }`}
                >
                  {/* Client photo */}
                  <div className="mb-5 flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-primary/10 bg-background">
                    <img
                      src={review.image}
                      alt={review.name}
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = avatarFallback;
                      }}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Client name */}
                  <h3 className="text-sm font-extrabold uppercase tracking-wide text-text">
                    {review.name}
                  </h3>

                  <p className="mt-1 text-xs text-text/50">{review.role}</p>

                  {/* Quote icon */}
                  <div className="my-5 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-white">
                    “
                  </div>

                  {/* Review */}
                  <blockquote className="max-w-md font-serif text-sm leading-7 text-text/65 sm:text-base md:text-sm lg:text-base">
                    “{review.message}”
                  </blockquote>

                  {/* Bottom accent */}
                  <div className="mt-auto pt-6">
                    <div className="h-1 w-10 rounded-full bg-primary/70" />
                  </div>
                </figure>
              );
            })}
          </div>

          {/* More reviews button */}
          <div className="mt-10 flex justify-center">
            <a
              href="#contact"
              className="rounded-lg border border-text/10 bg-card px-7 py-3.5 text-sm font-semibold text-text transition duration-300 hover:border-primary hover:bg-primary hover:text-white"
            >
              More reviews
            </a>
          </div>
        </div>
      </section>

      {/* LET'S TALK SECTION */}

      <section
        id="contact"
        className="relative overflow-hidden border-t border-white/10 px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
      >
        <div className="pointer-events-none absolute inset-0 z-0">
          <NetworkBackground />
        </div>
        <div className="relative z-10 mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-8 lg:grid-cols-3 lg:gap-12">
          {/* COLUMN 1: LET'S TALK */}
          <div className="flex flex-col items-start">
            <div className="mb-5 flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>

              <span className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-400">
                Available for opportunities
              </span>
            </div>

            <h2 className="mb-5 text-4xl font-bold leading-tight tracking-tight text-text transition-colors duration-300 sm:text-5xl lg:text-6xl">
              Let's
              <br />
              <span className="text-primary">Collaborate.</span>
            </h2>

            <p className="mb-7 max-w-md text-base leading-7 text-text/65">
              Have a project in mind? We're open to new projects,
              collaborations, and opportunities to build something meaningful
              with technology.
            </p>

            {/* WhatsApp conversation button */}
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                "Hi Alexander, I'd like to talk about a project.",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 border-b border-primary pb-2 text-sm font-semibold text-text transition-all duration-300 hover:gap-4 hover:text-primary"
            >
              Start a Conversation
              <span
                aria-hidden="true"
                className="inline-block text-lg text-primary transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              >
                ↗
              </span>
            </a>
          </div>

          {/* COLUMN 2: CONTACT DETAILS */}
          <div className="flex flex-col items-start md:pl-4 lg:pl-0">
            <h3 className="mb-7 text-xs font-semibold uppercase tracking-[0.25em] text-text/45">
              Contact Information
            </h3>

            <div className="group mb-7">
              <p className="mb-2 text-xs text-text/45 transition-colors duration-300 group-hover:text-primary">
                Email
              </p>

              <a
                href="mailto:chukwukaezenweani2@gmail.com"
                className="break-all text-sm text-text transition-all duration-300 hover:translate-x-1 hover:text-primary sm:text-base"
              >
                chukwukaezenweani2@gmail.com
              </a>
            </div>

            <div className="group mb-7">
              <p className="mb-2 text-xs text-text/45 transition-colors duration-300 group-hover:text-primary">
                WhatsApp
              </p>

              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                  "Hi Alexander, I'd like to talk about a project.",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact Alexander on WhatsApp"
                className="inline-flex items-center gap-2 text-sm text-text transition-all duration-300 hover:translate-x-1 hover:text-primary sm:text-base"
              >
                {whatsappDisplay}
              </a>
            </div>

            <div className="group mb-7">
              <p className="mb-2 text-xs text-text/45 transition-colors duration-300 group-hover:text-primary">
                Location
              </p>

              <p className="text-sm text-text transition-transform duration-300 group-hover:translate-x-1 sm:text-base">
                Abuja, Nigeria
              </p>
            </div>

            <div>
              <p className="mb-4 text-xs text-text/45">Connect with us</p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
                <a
                  href="https://github.com/1ECA1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text/75 transition-all duration-300 hover:-translate-y-0.5 hover:text-primary"
                >
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text/75 transition-all duration-300 hover:-translate-y-0.5 hover:text-primary"
                >
                  LinkedIn
                </a>

                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text/75 transition-all duration-300 hover:-translate-y-0.5 hover:text-primary"
                >
                  Instagram
                </a>

                <a
                  href={xProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text/75 transition-all duration-300 hover:-translate-y-0.5 hover:text-primary"
                >
                  X
                </a>

                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text/75 transition-all duration-300 hover:-translate-y-0.5 hover:text-primary"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* COLUMN 3: HOW I PLAN A BUILD */}
          <div className="relative md:col-span-2 lg:col-span-1">
            <div className="pointer-events-none absolute -right-10 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-primary/15 blur-[90px]" />

            <div className="relative rounded-3xl border border-text/10 bg-card/80 p-6 backdrop-blur-md transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 sm:p-7">
              <h3 className="text-xl font-bold text-text sm:text-2xl">
                How I plan a build
              </h3>

              <ol className="relative mt-7 space-y-5">
                {/* Vertical connector line */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-5 left-[19px] top-5 w-px bg-gradient-to-b from-primary/60 via-primary/25 to-transparent"
                />

                {buildProcess.map((step, index) => {
                  const Icon = step.icon;

                  return (
                    <li
                      key={step.title}
                      className="group relative flex gap-4 rounded-xl p-2 transition-all duration-300 hover:translate-x-1 hover:bg-primary/5"
                    >
                      <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-card text-primary transition-all duration-300 group-hover:scale-110 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                        <Icon size={18} />
                      </span>

                      <div className="pt-0.5">
                        <h4 className="text-sm font-bold text-text transition-colors duration-300 group-hover:text-primary sm:text-base">
                          <span className="mr-1.5 text-primary">
                            {index + 1}.
                          </span>
                          {step.title}
                        </h4>

                        <p className="mt-1 text-sm leading-6 text-text/60">
                          {step.text}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>

        {/* BOTTOM FOOTER LINE */}
        <div className=" relative z-10 mx-auto mt-14 flex w-full max-w-[1600px] flex-col justify-between gap-3 border-t border-white/10 pt-5 text-xs text-text/45 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} ALEXONE Digital Solutions.</p>

          <p className="transition-colors duration-300 hover:text-primary">
            Designed & developed with purpose.
          </p>
        </div>
      </section>
    </main>
  );
}
