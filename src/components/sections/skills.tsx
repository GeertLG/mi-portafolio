"use client";

import { SKILLS_DATA } from "@/constants";
import { useTranslations } from "next-intl";
import { Layout, Server, Wrench, Code2 } from "lucide-react";
import { motion } from "framer-motion";

const iconMap: Record<string, any> = {
  Layout: Layout,
  Server: Server,
  Wrench: Wrench,
  Code2: Code2
};

export default function Skills() {
  const t = useTranslations("Skills");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.2 } 
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-blue-600 dark:text-blue-400 font-semibold tracking-wider uppercase text-sm mb-2"
          >
            {t("title")}
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white"
          >
            {t("subtitle")}
          </motion.h3>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {SKILLS_DATA.map((category, index) => {
            const IconComponent = iconMap[category.icon] || Code2;

            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white dark:bg-zinc-900 rounded-2xl p-8 shadow-sm hover:shadow-md dark:shadow-none border border-gray-200 dark:border-zinc-800 transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                    <IconComponent size={24} />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white">
                    {t(`categories.${category.category}` as any)}
                  </h4>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span 
                      key={skill}
                      className="px-3 py-1 text-sm font-medium rounded-full bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-gray-300 border border-transparent transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}