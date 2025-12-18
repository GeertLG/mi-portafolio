"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { ArrowRight, Github, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  const t = useTranslations("Hero");

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="relative flex flex-col-reverse md:flex-row items-center justify-between min-h-[90vh] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-0 overflow-hidden">
      
      {/* Texto y Botones */}
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={{
          visible: { transition: { staggerChildren: 0.1 } } 
        }}
        className="w-full md:w-1/2 space-y-6 text-center md:text-left z-10"
      >
        <motion.span variants={fadeInUp} className="text-blue-600 dark:text-blue-400 font-semibold tracking-wider text-lg">
          {t("greeting")} Edgar Lomas
        </motion.span>
        
        <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white leading-tight">
          {t("role")}
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
            Next.js · React · Mobile-first UI 
          </span>
        </motion.h1>

        <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-white-400 font-medium mt-4">
          Software Engineering student · Open to internships and junior roles
        </motion.p>

        <motion.p variants={fadeInUp} className="text-lg text-gray-700 dark:text-gray-300 max-w-lg mx-auto md:mx-0">
          {t("description")}
        </motion.p>

        <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start pt-4">
          <Link 
            href="#projects" 
            className="px-8 py-3 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            {t("btn_projects")} <ArrowRight size={18} />
          </Link>
          
          <Link 
            href="#contact" 
            className="px-8 py-3 rounded-full bg-white dark:bg-transparent border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-zinc-800 text-gray-900 dark:text-white font-semibold transition-all shadow-sm dark:shadow-none"
          >
            {t("btn_contact")}
          </Link>
        </motion.div>

        <motion.div variants={fadeInUp} className="flex items-center gap-6 justify-center md:justify-start pt-6 text-gray-500">
          <a 
              href="https://github.com/GeertLG" 
              target="_blank" 
              className="hover:text-black dark:hover:text-purple-400 transition-all duration-300 hover:scale-110"
          >
              <Github size={36} />
          </a>
          
          <a 
              href="https://linkedin.com/in/edgar-lomas-g" 
              target="_blank" 
              className="hover:text-blue-600 transition-all duration-300 hover:scale-110"
          >
              <Linkedin size={36} />
          </a>
      </motion.div>
      </motion.div>

      {/* Imagen */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full md:w-1/2 flex justify-center relative mb-10 md:mb-0"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-blue-500/20 rounded-full blur-[100px] -z-10" />
        
        <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border-4 border-white dark:border-gray-800 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
            <img
                src="/EDGAR.jpg" 
                alt="Profile"
                className="w-full h-full object-cover"  
            />
        </div>
      </motion.div>
    </section>
  );
}