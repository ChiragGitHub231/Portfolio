import React from "react";
import { motion } from "motion/react";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { SectionHeader } from "./MotionPrimitives";

const contactItems = [
  {
    icon: Phone,
    label: "Phone",
    value: "+91 88491 30900",
    href: "tel:+918849130900",
    action: "Call now",
  },
  {
    icon: Mail,
    label: "Email",
    value: "chiragbhundiya433@gmail.com",
    href: "mailto:chiragbhundiya433@gmail.com",
    action: "Send email",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Vadodara, Gujarat, India",
    href: null,
    action: "Available for opportunities",
  },
];

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto scroll-mt-16"
    >
      <SectionHeader
        eyebrow="07 / CONTACT"
        title="Get In Touch"
        subtitle="Have a project in mind or want to connect? Feel free to reach out directly."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {contactItems.map((item, idx) => {
          const Icon = item.icon;
          const cardContent = (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="group h-full p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 hover:border-indigo-400/60 dark:hover:border-indigo-400/40 transition-all duration-300 flex flex-col items-center text-center"
            >
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Icon className="w-5 h-5" />
              </div>

              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {item.label}
              </h3>

              <p className="mt-1.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 break-all">
                {item.value}
              </p>

              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                <span>{item.action}</span>
                {item.href && <ArrowUpRight className="w-3.5 h-3.5" />}
              </span>
            </motion.div>
          );

          return item.href ? (
            <a key={item.label} href={item.href} className="block h-full">
              {cardContent}
            </a>
          ) : (
            <div key={item.label} className="h-full">
              {cardContent}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Contact;
