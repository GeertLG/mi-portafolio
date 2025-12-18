"use client";

import { PROJECTS_DATA } from "@/constants";
import { useTranslations } from "next-intl";
import { 
  Github, 
  ExternalLink, 
  MessageCircle, // Para el Chatbot
  Smartphone,    // Para la App Móvil
  Layout,        // Para el Portafolio
  Code2          // Icono por defecto
} from "lucide-react";
import { motion } from "framer-motion";

// Mapeo: Conectamos el ID del proyecto con su icono visual
const iconMap: Record<string, any> = {
  project1: MessageCircle, // Chatbot
  project2: Smartphone,    // App Móvil
  project3: Layout,        // Portafolio Web
};

export default function Projects() {
  const t = useTranslations("Projects");

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Encabezado */}
        <div className="mb-16 text-center">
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
            className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white"
          >
            {t("subtitle")}
          </motion.h3>
        </div>

        {/* Grid de Proyectos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS_DATA.map((project, index) => {
            const IconComponent = iconMap[project.id] || Code2;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group flex flex-col bg-white dark:bg-black border border-gray-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl dark:shadow-none transition-all duration-300 hover:-translate-y-1"
              >
                
                {/* ZONA DEL ICONO */}
                <div className="relative h-48 w-full flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-zinc-900 dark:to-black border-b border-gray-100 dark:border-zinc-800 overflow-hidden">
                  
                  {/* Círculo decorativo de fondo */}
                  <div className="absolute w-32 h-32 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-colors duration-500" />
                  
                  {/* El Icono Principal */}
                  <IconComponent 
                    size={64} 
                    strokeWidth={1.5}
                    className="text-gray-400 dark:text-zinc-600 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:scale-110 transition-all duration-500 relative z-10" 
                  />
                </div>

                {/* CONTENIDO */}
                <div className="flex flex-col flex-grow p-6">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h4>
                  
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 flex-grow line-clamp-3">
                    {t(`descriptions.${project.id}` as any)}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span 
                        key={tag} 
                        className="px-2.5 py-1 text-xs font-medium rounded-md bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border border-blue-100 dark:border-blue-900/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Botones */}
                  <div className="flex items-center gap-4 mt-auto pt-4 border-t border-gray-100 dark:border-zinc-800">
                    <a 
                      href={project.links.github} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
                    >
                      <Github size={18} />
                      {t("btn_code")}
                    </a>
                    
                    {/* Botón Demo (Solo aparece si el link NO es null) */}
                    {project.links.demo && (
                      <a 
                        href={project.links.demo} 
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline ml-auto"
                      >
                        {t("btn_demo")}
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
}