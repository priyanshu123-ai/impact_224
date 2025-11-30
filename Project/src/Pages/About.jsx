import { motion } from "framer-motion";
import { Target, Eye, Users, Award, Lightbulb, Rocket } from "lucide-react";
import { Card } from "@/components/ui/card";

const values = [
  { icon: Lightbulb, title: "Innovation", desc: "Pushing boundaries with cutting-edge solutions" },
  { icon: Users, title: "Collaboration", desc: "Working together to achieve excellence" },
  { icon: Award, title: "Quality", desc: "Delivering exceptional results every time" },
  { icon: Rocket, title: "Growth", desc: "Helping businesses scale and succeed" },
];

const team = [
  { name: "Alex Thompson", role: "CEO & Founder", expertise: "Strategy & Vision" },
  { name: "Sarah Martinez", role: "CTO", expertise: "Technical Architecture" },
  { name: "James Chen", role: "Creative Director", expertise: "Design & UX" },
  { name: "Emily Rodriguez", role: "Head of Development", expertise: "Full-Stack Engineering" },
  { name: "Michael Kim", role: "AI Solutions Lead", expertise: "Machine Learning" },
  { name: "Lisa Anderson", role: "Marketing Director", expertise: "Digital Strategy" },
];

const whyChooseUs = [
  "10+ years of industry experience",
  "500+ successful projects delivered",
  "Expert team of 50+ professionals",
  "98% client satisfaction rate",
  "Agile development methodology",
  "24/7 support and maintenance",
  "Transparent pricing and communication",
  "Cutting-edge technology stack",
];

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute top-20 left-20 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl animate-float" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              About <span className="bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent">Us</span>
            </h1>
            <p className="text-xl text-gray-400">
              We're a passionate team of digital innovators committed to transforming ideas into reality
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-900/50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 bg-white/5 backdrop-blur-lg border border-white/10 h-full">
                <Target className="w-12 h-12 text-amber-400 mb-4" />
                <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
                <p className="text-gray-400 leading-relaxed">
                  To empower businesses worldwide by delivering innovative digital solutions that drive growth, 
                  efficiency, and success. We believe in the transformative power of technology and strive to 
                  make it accessible and impactful for every organization we work with.
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 bg-white/5 backdrop-blur-lg border border-white/10 h-full">
                <Eye className="w-12 h-12 text-amber-400 mb-4" />
                <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
                <p className="text-gray-400 leading-relaxed">
                  To become the world's most trusted digital solutions partner, known for exceptional quality, 
                  innovation, and customer success. We envision a future where every business, regardless of 
                  size, has access to enterprise-grade digital capabilities.
                </p>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              Our <span className="bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent">Values</span>
            </h2>
            <p className="text-gray-400 text-lg">The principles that guide everything we do</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 bg-white/5 backdrop-blur-lg border border-white/10 hover:border-amber-400/50 transition-all duration-300 text-center h-full">
                  <value.icon className="w-12 h-12 text-amber-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-gray-400 text-sm">{value.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-900/50">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              Why <span className="bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent">Choose Us</span>
            </h2>
            <p className="text-gray-400 text-lg">What sets us apart from the competition</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {whyChooseUs.map((reason, index) => (
              <motion.div
                key={reason}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-3 p-4 bg-white/5 backdrop-blur-lg border border-white/10 rounded-lg"
              >
                <span className="w-2 h-2 rounded-full bg-amber-400 flex-shrink-0" />
                <span className="text-sm">{reason}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              Meet Our <span className="bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent">Team</span>
            </h2>
            <p className="text-gray-400 text-lg">The talented people behind our success</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 bg-white/5 backdrop-blur-lg border border-white/10 hover:border-amber-400/50 transition-all duration-300 text-center">
                  <div className="w-20 h-20 rounded-full bg-amber-400/20 mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl font-bold text-amber-400">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                  <p className="text-sm text-amber-400 mb-2">{member.role}</p>
                  <p className="text-sm text-gray-400">{member.expertise}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
