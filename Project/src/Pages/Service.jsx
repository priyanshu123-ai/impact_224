import { motion } from "framer-motion";
import { Code, Smartphone, Palette, Cloud, Zap, TrendingUp, Database, Shield, Cpu, Globe } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const allServices = [
  {
    icon: Code,
    title: "Web Development",
    description: "Custom websites and web applications built with cutting-edge technologies. From simple landing pages to complex enterprise solutions.",
    features: ["React & Next.js", "E-commerce", "Progressive Web Apps", "API Integration"],
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications for iOS and Android that deliver exceptional user experiences.",
    features: ["React Native", "Flutter", "Native iOS/Android", "App Store Optimization"],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Beautiful, intuitive interfaces that users love. We create designs that not only look great but convert.",
    features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
  },
  {
    icon: Database,
    title: "Digital Branding",
    description: "Complete brand identity solutions that make your business stand out in the digital landscape.",
    features: ["Logo Design", "Brand Guidelines", "Marketing Materials", "Social Media Assets"],
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Scalable, secure cloud infrastructure that grows with your business. We handle deployment, monitoring, and optimization.",
    features: ["AWS & Azure", "DevOps", "Serverless", "Cloud Migration"],
  },
  {
    icon: Shield,
    title: "Business Automation",
    description: "Streamline operations and reduce costs with intelligent automation solutions tailored to your workflow.",
    features: ["Process Automation", "Workflow Optimization", "Integration Services", "Custom Tools"],
  },
  {
    icon: Cpu,
    title: "AI-Powered Tools",
    description: "Leverage artificial intelligence to gain insights, automate tasks, and create innovative solutions.",
    features: ["Machine Learning", "Natural Language Processing", "Computer Vision", "Predictive Analytics"],
  },
  {
    icon: TrendingUp,
    title: "Marketing & SEO",
    description: "Drive traffic and conversions with data-driven digital marketing strategies and search engine optimization.",
    features: ["SEO Optimization", "Content Strategy", "Social Media Marketing", "Analytics & Reporting"],
  },
  {
    icon: Globe,
    title: "Enterprise Software",
    description: "Custom enterprise solutions designed to solve complex business challenges and improve efficiency.",
    features: ["Custom CRM", "ERP Systems", "Business Intelligence", "System Integration"],
  },
  {
    icon: Zap,
    title: "API Development",
    description: "Robust, scalable APIs that power your applications and enable seamless integrations with third-party services.",
    features: ["REST & GraphQL", "API Documentation", "Rate Limiting", "Security Best Practices"],
  },
];

export default function Services() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 bg-amber-400/20 rounded-full blur-3xl animate-float" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Our <span className="bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent">Services</span>
            </h1>
            <p className="text-xl text-gray-400">
              Comprehensive digital solutions designed to propel your business forward
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {allServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-8 bg-white/5 backdrop-blur-lg border border-white/10 hover:border-amber-400/50 transition-all duration-300 group h-full">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 rounded-lg bg-amber-400/10 group-hover:bg-amber-400/20 transition-colors">
                      <service.icon className="w-8 h-8 text-amber-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-2 group-hover:text-amber-400 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-gray-400 mb-4">{service.description}</p>
                      <ul className="space-y-2">
                        {service.features.map((feature) => (
                          <li key={feature} className="text-sm text-gray-400 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-900/50">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl font-bold mb-6">
              Let's Build Something <span className="bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent">Amazing</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Ready to start your project? Get in touch and let's discuss how we can help.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-amber-400 text-gray-950 hover:bg-amber-500 shadow-lg shadow-amber-400/30">
                Start Your Project
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
