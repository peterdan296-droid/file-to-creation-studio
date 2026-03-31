import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Video, Database, Share2, Plug, Mail, Brain,
  ArrowRight, Star, Quote, ChevronRight,
} from "lucide-react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import HeroParticles from "@/components/HeroParticles";
import HeroWorkflowNodes from "@/components/HeroWorkflowNodes";
import { projects } from "@/data/projects";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
};

const skills = [
  { icon: Video, title: "AI Video Automation", desc: "Auto-generate and publish videos across platforms with AI avatars and scripts." },
  { icon: Database, title: "Data & CRM Automation", desc: "Streamline lead management, data syncing, and CRM workflows." },
  { icon: Share2, title: "Social Media Systems", desc: "Multi-platform scheduling, posting, and engagement automation." },
  { icon: Plug, title: "API Integrations", desc: "Connect any tools via REST APIs, webhooks, and custom integrations." },
  { icon: Mail, title: "Email & Trigger Workflows", desc: "Event-driven email sequences, notifications, and follow-ups." },
  { icon: Brain, title: "AI Content Generation", desc: "Multiply content output with GPT-powered writing and distribution." },
];

const tools = [
  "Zapier", "Make", "Airtable", "Notion", "OpenAI", "HeyGen",
  "Google Workspace", "Stripe", "Webhooks", "REST APIs", "Slack", "Shopify",
];

const testimonials = [
  { name: "Sarah Chen", role: "CEO, TechScale", quote: "Our team saves 20+ hours every week. The automation systems are flawless.", avatar: "SC" },
  { name: "Marcus Rivera", role: "Founder, ContentFlow", quote: "Went from 3 videos a week to 15+ without hiring anyone. Incredible ROI.", avatar: "MR" },
  { name: "Emily Nakamura", role: "COO, ShipFast", quote: "Order processing went from hours to minutes. Our error rate dropped to near zero.", avatar: "EN" },
];

const Index = () => (
  <Layout>
    {/* Hero */}
    <section className="relative overflow-hidden min-h-[90vh] flex items-center">
      {/* Dot matrix grid */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute inset-0 dot-grid opacity-20" />

      {/* Enhanced glowing orbs */}
      <div className="absolute top-[30%] right-[20%] w-[700px] h-[700px] rounded-full blur-[160px] animate-pulse-glow"
        style={{ background: "radial-gradient(circle, hsl(18 100% 50% / 0.12) 0%, hsl(43 100% 50% / 0.04) 50%, transparent 70%)" }}
      />
      <div className="absolute top-[40%] left-[5%] w-[500px] h-[500px] rounded-full blur-[140px] animate-pulse-glow"
        style={{ background: "radial-gradient(circle, hsl(43 100% 50% / 0.08) 0%, hsl(18 100% 50% / 0.03) 50%, transparent 70%)", animationDelay: "1.5s" }}
      />

      {/* Mesh gradient */}
      <div className="absolute top-1/2 left-[55%] -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full opacity-40"
        style={{ background: "radial-gradient(ellipse at 60% 50%, hsl(18 100% 50% / 0.1) 0%, hsl(43 100% 50% / 0.04) 30%, transparent 60%)" }}
      />

      {/* Noise texture overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")", backgroundRepeat: "repeat", backgroundSize: "128px 128px" }} />

      {/* Floating particles */}
      <HeroParticles />

      {/* Workflow nodes visual */}
      <HeroWorkflowNodes />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="max-w-4xl lg:max-w-3xl lg:mx-0 lg:ml-[5%] mx-auto text-center lg:text-left"
          initial="initial"
          animate="animate"
          variants={stagger}
        >
          <motion.div variants={fadeUp}>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-mono font-semibold text-primary bg-primary/10 border border-primary/20 mb-6">
              ⚡ Automation Engineer & AI Specialist
            </span>
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight"
          >
            Your Business Runs.{" "}
            <span className="gradient-text glow-text">My Automations</span>{" "}
            Do the Work.
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl lg:max-w-xl"
          >
            I design intelligent automation systems that eliminate repetitive work,
            cut costs, and scale your business without hiring more people.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start"
          >
            <Link
              to="/portfolio"
              className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all glow-cyan inline-flex items-center gap-2"
            >
              View My Work <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-lg bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/80 transition-all border border-border inline-flex items-center gap-2"
            >
              Let's Talk
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>

    {/* Skills Showcase */}
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="CAPABILITIES"
          title="What I Automate"
          description="End-to-end automation solutions powered by AI and modern integration platforms."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:glow-cyan"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <skill.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{skill.title}</h3>
              <p className="text-sm text-muted-foreground">{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Case Study Preview */}
    <section className="py-20 md:py-28 bg-card/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="MY PORTFOLIO"
          title="Real Results, Real Impact"
          description="See how automation transforms businesses."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.slice(0, 3).map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                to={`/case-study/${project.id}`}
                className="flex flex-col group rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300 h-full overflow-hidden"
              >
                {/* Project Image Placeholder */}
                <div className="relative h-44 bg-secondary overflow-hidden">
                  <div className="absolute inset-0 grid-bg opacity-15" />
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/8" />
                  <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-card to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                      <div className="w-6 h-6 rounded-full bg-primary/25" />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col flex-1 p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.tools.slice(0, 3).map((tool) => (
                      <span key={tool} className="px-2 py-0.5 text-xs font-mono rounded bg-secondary text-muted-foreground">
                        {tool}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 flex-1">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.results.slice(0, 2).map((r) => (
                      <span key={r} className="px-2 py-1 text-xs font-semibold rounded bg-primary/10 text-primary">
                        {r}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
          >
            View All Projects <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>

    {/* Tools */}
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading badge="TECH STACK" title="Tools I Use" />
        <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
          {tools.map((tool, i) => (
            <motion.div
              key={tool}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="px-5 py-3 rounded-xl bg-card border border-border text-sm font-medium text-foreground hover:border-primary/30 hover:text-primary transition-all hover-scale"
            >
              {tool}
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-20 md:py-28 bg-card/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading badge="TESTIMONIALS" title="What Clients Say" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-xl bg-card border border-border"
            >
              <Quote className="w-8 h-8 text-primary/30 mb-4" />
              <p className="text-foreground mb-6 leading-relaxed">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold text-primary">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 fill-primary text-primary" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center p-10 md:p-16 rounded-2xl bg-card border border-border relative overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-20" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Automate?</h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Let's build a system that saves you hours every week.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold text-lg hover:bg-primary/90 transition-all glow-cyan-strong"
            >
              Request an Automation Build <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default Index;
