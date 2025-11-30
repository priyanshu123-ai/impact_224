import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Code, Smartphone, Palette, Cloud, Zap, TrendingUp, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { useRef } from "react";
import heroBg from "../assets/hero-bg.jpg";
import servicesBg from "../assets/services-bg.jpg";

const services = [
  { icon: Code, title: "Web Development", desc: "Custom websites and web applications" },
  { icon: Smartphone, title: "Mobile Apps", desc: "Native and cross-platform solutions" },
  { icon: Palette, title: "UI/UX Design", desc: "Beautiful, intuitive user experiences" },
  { icon: Cloud, title: "Cloud Solutions", desc: "Scalable cloud infrastructure" },
  { icon: Zap, title: "AI Integration", desc: "Cutting-edge AI-powered tools" },
  { icon: TrendingUp, title: "Digital Marketing", desc: "SEO, content, and strategy" },
];

const stats = [
  { value: "500+", label: "Projects Completed" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "50+", label: "Team Members" },
  { value: "10+", label: "Years Experience" },
];

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechStart",
    text: "WebSphere transformed our digital presence. Their expertise is unmatched.",
  },
  {
    name: "Michael Chen",
    role: "Founder, InnovateCo",
    text: "Outstanding work! They delivered beyond our expectations.",
  },
  {
    name: "Emily Rodriguez",
    role: "CMO, GrowthHub",
    text: "The team's creativity and technical skills are exceptional.",
  },
];

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 400]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  const springY = useSpring(heroY, { stiffness: 100, damping: 30 });

  return (
    <div className="overflow-hidden">
      {/* Hero Section with Parallax */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          style={{ y: springY, scale: heroScale }}
          className="absolute inset-0 z-0"
        >
          <img
            src={heroBg}
            alt="Hero Background"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-950/50 via-gray-950/70 to-gray-950" />
        </motion.div>

        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [0, 200]) }}
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 10, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-20 right-20 w-96 h-96 bg-amber-400/20 rounded-full blur-3xl"
        />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [0, 300]) }}
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -10, 0],
          }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute bottom-20 left-20 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl"
        />
        
        <motion.div
          style={{ opacity: heroOpacity }}
          className="container mx-auto px-6 relative z-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center max-w-5xl mx-auto"
          >
            <motion.h1
              className="text-[2.8rem] md:text-8xl lg:text-[9rem] font-bold mb-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              Transforming Ideas Into{" "}
              <span className="bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent">Digital Reality</span>
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl text-gray-400 mb-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              We craft innovative digital solutions that propel businesses into the future
            </motion.p>
            <motion.div
              className="flex gap-6 justify-center flex-wrap"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <Link to="/contact">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" className="bg-amber-400 text-gray-950 hover:bg-amber-500 shadow-lg shadow-amber-400/30 text-lg px-8 py-6">
                    Get Started <ArrowRight className="ml-2" size={24} />
                  </Button>
                </motion.div>
              </Link>
              <Link to="/portfolio">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" variant="outline" className="border-amber-400 text-amber-400 hover:bg-amber-400/10 text-lg px-8 py-6">
                    View Portfolio
                  </Button>
                </motion.div>
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-amber-400 text-sm flex flex-col items-center gap-2"
          >
            <span>Scroll to explore</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M12 5v14M19 12l-7 7-7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.div>
        </motion.div>
      </section>

      {/* Services Preview with Parallax Background */}
      <section className="py-32 relative overflow-hidden">
        <motion.div
          style={{
            y: useTransform(scrollYProgress, [0, 1], [0, -200]),
          }}
          className="absolute inset-0 z-0"
        >
          <img
            src={servicesBg}
            alt="Services Background"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-950/95 to-gray-950" />
        </motion.div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-6">
              Our <span className="bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">
              Comprehensive digital solutions for modern businesses
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10 }}
              >
                <Card className="p-8 bg-white/5 backdrop-blur-lg border border-white/10 hover:border-amber-400/50 transition-all duration-500 group cursor-pointer h-full hover:-translate-y-2 hover:shadow-2xl">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6 }}
                  >
                    <service.icon className="w-16 h-16 text-amber-400 mb-6" />
                  </motion.div>
                  <h3 className="text-2xl font-semibold mb-3 group-hover:text-amber-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-400">{service.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <Link to="/services">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="outline" size="lg" className="border-amber-400 text-amber-400 hover:bg-amber-400/10 text-lg p-6 font-semibold">
                  View All Services <ArrowRight className="ml-2" size={20} />
                </Button>
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section with Counter Animation */}
      <section className="py-32 bg-gray-900/30 relative overflow-hidden">
        <motion.div
          animate={{
            x: [-100, 100, -100],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-0 left-0 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl"
        />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 + 0.3, type: "spring", stiffness: 200 }}
                  className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent mb-4"
                >
                  {stat.value}
                </motion.div>
                <div className="text-gray-400 text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials with Stagger Animation */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-6">
              Client <span className="bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent">Testimonials</span>
            </h2>
            <p className="text-gray-400 text-xl">What our clients say about us</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 50, rotateY: -20 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ y: -10, rotateY: 5 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <Card className="p-8 bg-white/5 backdrop-blur-lg border border-white/10 h-full hover:-translate-y-2 hover:shadow-2xl transition-all">
                  <motion.p
                    className="text-gray-400 mb-6 italic text-lg leading-relaxed"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: index * 0.2 + 0.3 }}
                  >
                    "{testimonial.text}"
                  </motion.p>
                  <div className="border-t border-gray-800 pt-6">
                    <p className="font-semibold text-lg">{testimonial.name}</p>
                    <p className="text-sm text-amber-400">{testimonial.role}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section with Magnetic Effect */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-400/10 via-amber-400/10 to-amber-400/10" />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 30, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-400/20 rounded-full blur-3xl"
        />
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h2
              className="text-5xl md:text-7xl font-bold mb-8"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              Ready to <span className="bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent">Get Started?</span>
            </motion.h2>
            <motion.p
              className="text-xl md:text-2xl text-gray-400 mb-12"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Let's discuss your project and bring your vision to life
            </motion.p>
            <Link to="/contact">
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                animate={{ y: [0, -10, 0] }}
                transition={{ y: { duration: 2, repeat: Infinity } }}
              >
                <Button size="lg" className="bg-amber-400 text-gray-950 hover:bg-amber-500 shadow-lg shadow-amber-400/30 text-lg px-10 py-7">
                  Contact Us Today <ArrowRight className="ml-2" size={24} />
                </Button>
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
