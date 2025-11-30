import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useState, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

// Import project images
import projectEcommerce from "../assets/project-ecommerce.jpg";
import projectFitness from "../assets/project-fitness.jpg";
import projectBanking from "../assets/project-banking.jpg";
import projectAI from "../assets/project-ai.jpg";
import projectRealEstate from "../assets/project-realestate.jpg";

const categories = ["All", "Web", "Mobile", "UI/UX", "Branding", "AI"];

const projects = [
  {
    title: "E-Commerce Platform",
    category: "Web",
    description: "Modern shopping experience with AI recommendations",
    tech: ["React", "Node.js", "MongoDB"],
    image: projectEcommerce,
  },
  {
    title: "Fitness Tracking App",
    category: "Mobile",
    description: "Cross-platform app with real-time analytics",
    tech: ["React Native", "Firebase"],
    image: projectFitness,
  },
  {
    title: "Banking Dashboard",
    category: "UI/UX",
    description: "Intuitive financial management interface",
    tech: ["Figma", "Design System"],
    image: projectBanking,
  },
  {
    title: "Tech Startup Brand",
    category: "Branding",
    description: "Complete brand identity for SaaS company",
    tech: ["Logo", "Guidelines", "Assets"],
    image: projectBanking,
  },
  {
    title: "AI Chatbot Integration",
    category: "AI",
    description: "Customer support automation with NLP",
    tech: ["Python", "TensorFlow", "GPT"],
    image: projectAI,
  },
  {
    title: "Real Estate Portal",
    category: "Web",
    description: "Property search with advanced filters",
    tech: ["Next.js", "PostgreSQL", "Maps"],
    image: projectRealEstate,
  },
  {
    title: "Recipe Sharing App",
    category: "Mobile",
    description: "Social platform for food enthusiasts",
    tech: ["Flutter", "Cloud Functions"],
    image: projectFitness,
  },
  {
    title: "Healthcare Portal",
    category: "Web",
    description: "Patient management and telemedicine",
    tech: ["React", "WebRTC", "HIPAA"],
    image: projectEcommerce,
  },
  {
    title: "Travel Booking Design",
    category: "UI/UX",
    description: "Seamless booking experience design",
    tech: ["User Research", "Prototyping"],
    image: projectBanking,
  },
];

function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.8]);

  const springY = useSpring(y, { stiffness: 100, damping: 30 });

  return (
    <motion.div
      ref={cardRef}
      style={{ y: springY, opacity, scale }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Card className="overflow-hidden bg-white/5 backdrop-blur-lg border border-white/10 hover:border-amber-400/50 transition-all duration-300 group h-full flex flex-col hover:-translate-y-2 hover:shadow-2xl">
        <div className="relative w-full h-64 overflow-hidden">
          <motion.img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/50 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
        </div>
        <div className="p-6 flex-1 flex flex-col">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs px-3 py-1 rounded-full bg-amber-400/20 text-amber-400 font-medium">
              {project.category}
            </span>
          </div>
          <h3 className="text-2xl font-bold mb-3 group-hover:text-amber-400 transition-colors">
            {project.title}
          </h3>
          <p className="text-gray-400 mb-4 flex-1">{project.description}</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="text-xs px-3 py-1 rounded-full bg-gray-800 text-gray-400 border border-gray-700"
              >
                {tech}
              </span>
            ))}
          </div>
          <Button
            variant="outline"
            className="w-full p-5 rounded-lg border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-gray-950 transition-all"
          >
            View Project <ExternalLink className="ml-2" size={16} />
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen">
      {/* Hero with Parallax */}
      <section ref={heroRef} className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-amber-400/20 via-transparent to-gray-950" />
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 5, 0],
            }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute top-20 right-20 w-96 h-96 bg-amber-400/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, -5, 0],
            }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute bottom-20 left-20 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl"
          />
        </motion.div>

        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [0, 150]) }}
          className="container mx-auto px-6 relative z-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1
              className="text-6xl md:text-8xl font-bold mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              Our <span className="bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent">Portfolio</span>
            </motion.h1>
            <motion.p
              className="text-xl text-gray-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Explore our latest projects and see what we can create for you
            </motion.p>
          </motion.div>
        </motion.div>
      </section>

      {/* Filter */}
      <section className="py-8 bg-gray-900/50 sticky top-20 z-40 backdrop-blur-lg border-b border-gray-800">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap gap-3 justify-center"
          >
            {categories.map((category, index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <Button
                  variant={selectedCategory === category ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category)}
                  className={
                    selectedCategory === category
                      ? "bg-amber-400 text-gray-950 shadow-lg shadow-amber-400/50"
                      : "border-gray-700 hover:border-amber-400/50"
                  }
                >
                  {category}
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid with Parallax */}
      <section className="py-20 relative overflow-hidden">
        <motion.div
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-40 right-10 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl"
        />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section with Parallax */}
      <section className="py-32 relative overflow-hidden">
        <motion.div
          style={{
            y: useTransform(scrollYProgress, [0, 1], [0, -100]),
          }}
          className="absolute inset-0 bg-gradient-to-r from-amber-400/10 to-amber-400/10"
        />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-5xl font-bold mb-6">
              Ready to Start Your <span className="bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent">Project?</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Let's create something extraordinary together
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                className="bg-amber-400 text-gray-950 hover:bg-amber-500 shadow-lg shadow-amber-400/30 px-8"
              >
                Get Started Today
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
