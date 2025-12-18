"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Award, BookOpen, CheckCircle2 } from "lucide-react";

export default function About() {
  const t = useTranslations("About");

  // Usamos t.raw() para obtener los arrays del JSON
  const certifications = t.raw("certifications") as any[];
  const learning = t.raw("learning") as any[];

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabecera de Sección */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-blue-600 dark:text-blue-400 font-semibold tracking-wider uppercase text-sm mb-2"
          >
            {t("section_title")}
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white"
          >
            {t("title")}
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Columna Izquierda: Historia y Educación */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 text-gray-700 dark:text-gray-300 text-lg leading-relaxed"
          >
            <p>{t("description_1")}</p>
            <p>{t("description_2")}</p>
            <p>{t("description_3")}</p>

            <div className="pt-4 flex items-center gap-3 text-blue-600 dark:text-blue-400 font-medium bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-100 dark:border-blue-900/50">
              <BookOpen className="shrink-0" size={24} />
              <span>{t("education")}</span>
            </div>
          </motion.div>

          {/* Columna Derecha: Certificaciones y Cursos */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Certificaciones */}
            <div>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <Award className="text-blue-600 dark:text-blue-400" /> 
                {t("certifications_title")}
              </h4>
              <div className="grid gap-4">
                {certifications.map((cert, index) => (
                  <div key={index} className="bg-white dark:bg-black p-4 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm hover:border-blue-400 dark:hover:border-blue-600 transition-colors">
                    <h5 className="text-gray-900 dark:text-white font-semibold">{cert.name}</h5>
                    <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 mt-1">
                      <span>{cert.issuer}</span>
                      <span>{cert.year}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Aprendizaje en curso */}
            {learning && learning.length > 0 && (
               <div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4 mt-8 flex items-center gap-2">
                    <CheckCircle2 className="text-green-600 dark:text-green-400" />
                    {t("learning_title")}
                  </h4>
                  {learning.map((item, index) => (
                    <div key={index} className="bg-white dark:bg-black p-4 rounded-xl border border-gray-200 dark:border-zinc-800">
                        <div className="flex justify-between mb-2">
                            <span className="font-medium text-gray-900 dark:text-white">{item.name}</span>
                            <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-full">{item.status}</span>
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Platform: {item.platform}</p>
                    </div>
                  ))}
               </div>
            )}
          </motion.div>
        </div>

      </div>
    </section>
  );
}