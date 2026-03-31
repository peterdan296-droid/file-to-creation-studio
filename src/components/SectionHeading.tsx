import { motion } from "framer-motion";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  description?: string;
}

const SectionHeading = ({ badge, title, description }: SectionHeadingProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="text-center mb-14"
  >
    {badge && (
      <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-semibold text-primary bg-primary/10 border border-primary/20 mb-4">
        {badge}
      </span>
    )}
    <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
    {description && (
      <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">{description}</p>
    )}
  </motion.div>
);

export default SectionHeading;
