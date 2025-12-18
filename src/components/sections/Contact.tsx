"use client";

import { useTranslations } from "next-intl";
import { Mail, MessageCircle, Send, CheckCircle } from "lucide-react"; 
import { motion } from "framer-motion";
import { useForm, ValidationError } from "@formspree/react"; 

export default function Contact() {
  const t = useTranslations("Contact");
  const [state, handleSubmit] = useForm("xrezzjna");

  return (
    <section id="contact" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          
          {/* Info de contacto  */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-blue-400 font-semibold uppercase text-sm mb-2">{t("title")}</h2>
              <h3 className="text-4xl font-bold text-white mb-4">{t("subtitle")}</h3>
              <p className="text-gray-400 text-lg">{t("description")}</p>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2 }}
               className="space-y-4"
            >
              {/* Email Card */}
              <a href="mailto:edgarglomas04@gmail.com" className="flex items-center gap-4 p-4 bg-zinc-900 rounded-xl border border-zinc-800 hover:border-blue-500 transition-colors group">
                <div className="p-3 bg-blue-900/30 text-blue-400 rounded-lg group-hover:scale-110 transition-transform">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium text-white">edgarglomas04@gmail.com</p>
                </div>
              </a>

              {/* WhatsApp Card */}
              <a href="https://wa.me/526183099407" target="_blank" className="flex items-center gap-4 p-4 bg-zinc-900 rounded-xl border border-zinc-800 hover:border-green-500 transition-colors group">
                <div className="p-3 bg-green-900/30 text-green-400 rounded-lg group-hover:scale-110 transition-transform">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">WhatsApp</p>
                  <p className="font-medium text-white">+52 618 309 9407</p>
                </div>
              </a>
            </motion.div>
          </div>

          {/* Formulario */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 shadow-xl"
          >
            {state.succeeded ? (
                <div className="text-center py-12 space-y-4">
                    <div className="w-16 h-16 bg-green-900/30 text-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-white">Message Sent!</h3>
                    <p className="text-gray-400">Thanks for reaching out, Edgar. I'll get back to you soon.</p>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium mb-2 text-gray-300">{t("form_name")}</label>
                        <input 
                            id="name"
                            type="text" 
                            name="name" 
                            required
                            className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-white placeholder-gray-500" 
                            placeholder="John Doe"
                        />
                        <ValidationError prefix="Name" field="name" errors={state.errors} className="text-red-400 text-sm mt-1" />
                    </div>
                    
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-2 text-gray-300">{t("form_email")}</label>
                        <input 
                            id="email"
                            type="email" 
                            name="email" 
                            required
                            className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-white placeholder-gray-500" 
                            placeholder="john@example.com"
                        />
                        <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-400 text-sm mt-1" />
                    </div>
                    
                    <div>
                        <label htmlFor="message" className="block text-sm font-medium mb-2 text-gray-300">{t("form_message")}</label>
                        <textarea 
                            id="message"
                            name="message" 
                            required
                            rows={4} 
                            className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-white placeholder-gray-500" 
                            placeholder="Hi Edgar, I have a project..."
                        />
                        <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-400 text-sm mt-1" />
                    </div>

                    <button 
                        type="submit" 
                        disabled={state.submitting}
                        className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-600/50 disabled:cursor-not-allowed text-white font-bold rounded-lg flex items-center justify-center gap-2 transition-all group"
                    >
                        {state.submitting ? "Sending..." : t("form_btn")} 
                        {!state.submitting && <Send size={18} className="group-hover:translate-x-1 transition-transform" />}
                    </button>
                </form>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
}