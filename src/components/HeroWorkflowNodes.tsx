import { motion } from "framer-motion";

const nodes = [
  { label: "Trigger", x: "70%", y: "20%", delay: 0.2 },
  { label: "Process", x: "78%", y: "40%", delay: 0.5 },
  { label: "Output", x: "72%", y: "60%", delay: 0.8 },
];

const HeroWorkflowNodes = () => (
  <div className="absolute inset-0 hidden lg:block pointer-events-none">
    {/* Connection lines */}
    <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.15 }}>
      <line x1="72%" y1="25%" x2="80%" y2="40%" stroke="hsl(18 100% 55%)" strokeWidth="1" strokeDasharray="6 4" />
      <line x1="80%" y1="45%" x2="74%" y2="60%" stroke="hsl(18 100% 55%)" strokeWidth="1" strokeDasharray="6 4" />
    </svg>
    {nodes.map((node) => (
      <motion.div
        key={node.label}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: node.delay, duration: 0.5 }}
        className="absolute px-4 py-2 rounded-lg bg-card/80 border border-border backdrop-blur-sm text-xs font-mono text-muted-foreground"
        style={{ left: node.x, top: node.y }}
      >
        <span className="inline-block w-2 h-2 rounded-full bg-primary mr-2" />
        {node.label}
      </motion.div>
    ))}
  </div>
);

export default HeroWorkflowNodes;
