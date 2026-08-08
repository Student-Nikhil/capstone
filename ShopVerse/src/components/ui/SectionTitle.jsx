import { motion } from "framer-motion";

const SectionTitle = ({
  badge,
  title,
  subtitle,
  center = true,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-14 ${
        center ? "text-center" : "text-left"
      }`}
    >
      {badge && (
        <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
          {badge}
        </span>
      )}

      <h2 className="mt-4 text-4xl font-extrabold text-slate-900">
        {title}
      </h2>

      <p className="mt-3 text-lg text-slate-500">
        {subtitle}
      </p>
    </motion.div>
  );
};

export default SectionTitle;