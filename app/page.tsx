"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaFacebook,
  FaUserCircle,
  FaGithub,
  FaLink,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

type TabType = "view all" | "about" | "projects" | "contact";

export default function FacebookProfile() {
  const [activeTab, setActiveTab] = useState<TabType>("view all");

  const tabs: TabType[] = ["view all", "about", "projects", "contact"];

  return (
    <div className="bg-gray-100 dark:bg-[#18191A] min-h-screen transition-colors duration-500">

      {/* Top Bar */}
      <header className="bg-white dark:bg-[#242526] fixed w-full top-0 z-50 shadow">
        <div className="max-w-7xl mx-auto px-3 py-2 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <FaFacebook className="text-blue-600 text-3xl" />
            <span className="font-bold text-md sm:text-lg">My Profile</span>
          </div>
          <FaUserCircle className="text-3xl cursor-pointer" />
        </div>
      </header>

      {/* Cover + Profile */}
      <div className="relative w-full mt-14">
        {/* Cover Image */}
        <motion.div
          className="w-full h-40 sm:h-52 md:h-60 bg-cover bg-center"
          style={{ backgroundImage: "url('/Flowers.jpg')" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        />

        {/* Profile Picture */}
        <motion.div
          className="absolute left-1/2 -bottom-12 transform -translate-x-1/2 w-24 h-24 sm:w-28 sm:h-28"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
        >
          <img
            src="/Nova.jpg"
            alt="Profile"
            className="w-full h-full object-cover rounded-full border-4 border-white dark:border-[#242526]"
          />
        </motion.div>
      </div>

      {/* Name & Tabs */}
      <div className="max-w-7xl mx-auto mt-16 px-3 text-center">

        <h1 className="text-xl sm:text-2xl font-bold">
          ANA NOVA NUÑEZ
        </h1>

        <p className="text-gray-500 dark:text-gray-300 text-sm sm:text-base">
          Information Technology Student
        </p>

        {/* Tabs */}
        <div className="flex justify-center flex-wrap gap-2 mt-4 border-b pb-2 border-gray-300 dark:border-gray-600">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-xs sm:text-sm px-3 py-1 rounded-full font-semibold transition-all 
                ${
                  activeTab === tab
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 dark:bg-[#3A3B3C] text-gray-700 dark:text-gray-200"
                }`}
            >
              {tab.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="mt-6">
          {activeTab === "view all" && <ViewAll />}
          {activeTab === "about" && <About />}
          {activeTab === "projects" && <Projects />}
          {activeTab === "contact" && <Contact />}
        </div>
      </div>
    </div>
  );
}

/* --------------------- SECTIONS --------------------- */

function ViewAll() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-[#242526] rounded-xl shadow p-4 space-y-6"
    >
      <Section title="About Me">
        I am a motivated and detail-oriented individual with strong communication and multitasking abilities. I thrive in fast-paced environments, adapt quickly to new challenges, and remain calm under pressure. I’m passionate about contributing to a team where I can continue developing my skills and grow professionally...
      </Section>

      <Section title="Education">
        <ul className="text-sm space-y-1">
          <li>📘 Pilipog Elementary School — 2012–2013</li>
          <li>📗 Cordova Catholic Cooperative School — 2016–2020</li>
          <li>📙 Cordova Public College — 2021–Present</li>
        </ul>
      </Section>

      <Section title="Skills">
        <SkillBar name="Time Management" level="80%" />
        <SkillBar name="Teamwork" level="75%" />
        <SkillBar name="Multitasking" level="70%" />
        <SkillBar name="Problem Solving" level="65%" />
      </Section>

      <Section title="Projects">
        <Project
          title="FCFS Scheduling Simulator"
        description="CPU Scheduling Simulator demonstrates how CPU scheduling algorithms manage process execution inside an OS. Shows process selection, wait times, and CPU time distribution."
          link="https://peaceful-stroopwafel-0dc5da.netlify.app/"
          image="/FCFS.JPG"
        />

        <Project
          title="E-Commerce Website"
           description="An E-Commerce platform is a digital marketplace that allows businesses and individuals to buy and sell products or services online. This platform provides users with a seamless shopping experience, featuring product catalogs, shopping carts, secure payment gateways, and order tracking systems."
          link="https://mastering-react-and-api-integration.vercel.app/"
          image="/E-Commerce.PNG"
        />
      </Section>

      <Section title="Contact">
        <ContactList />
      </Section>
    </motion.div>
  );
}

function About() {
  return (
    <motion.div className="bg-white dark:bg-[#242526] rounded-xl shadow p-4">
      <Section title="About Me">
      I am a motivated and detail-oriented individual with strong communication and multitasking abilities. I thrive in fast-paced environments, adapt quickly to new challenges, and remain calm under pressure. I’m passionate about contributing to a team where I can continue developing my skills and grow professionally...
      </Section>
    </motion.div>
  );
}

function Projects() {
  return (
    <motion.div className="bg-white dark:bg-[#242526] rounded-xl shadow p-4 space-y-4">
      <Project
        title="FCFS Scheduling Simulator"
       description="CPU Scheduling Simulator demonstrates how CPU scheduling algorithms manage process execution inside an OS. Shows process selection, wait times, and CPU time distribution."
        link="https://peaceful-stroopwafel-0dc5da.netlify.app/"
        image="/FCFS.JPG"
      />

      <Project
        title="E-Commerce Website"
       description="An E-Commerce platform is a digital marketplace that allows businesses and individuals to buy and sell products or services online. This platform provides users with a seamless shopping experience, featuring product catalogs, shopping carts, secure payment gateways, and order tracking systems."
        link="https://mastering-react-and-api-integration.vercel.app/"
        image="/E-Commerce.PNG"
      />
    </motion.div>
  );
}

function Contact() {
  return (
    <motion.div className="bg-white dark:bg-[#242526] rounded-xl shadow p-4">
      <ContactList />
    </motion.div>
  );
}

/* --------------------- COMPONENTS --------------------- */

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-semibold text-base mb-2">{title}</h2>
      <div className="text-sm leading-relaxed">{children}</div>
    </div>
  );
}

function SkillBar({ name, level }: { name: string; level: string }) {
  return (
    <div className="mb-3">
      <p className="text-xs mb-1">{name}</p>
      <div className="w-full bg-gray-300 dark:bg-[#3A3B3C] rounded-full h-2">
        <div className="bg-blue-600 h-2 rounded-full" style={{ width: level }} />
      </div>
    </div>
  );
}

function Project({
  title,
  description,
  link,
  image,
}: {
  title: string;
  description: string;
  link?: string;
  image?: string;
}) {
  return (
    <div className="p-3 bg-gray-100 dark:bg-[#3A3B3C] rounded-lg space-y-2">
      {image && (
        <div className="w-full h-40 overflow-hidden rounded-md">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <h3 className="text-sm font-semibold">{title}</h3>
      <p className="text-xs">{description}</p>

      {link && (
        <a
          href={link}
          target="_blank"
          className="text-blue-500 text-xs flex items-center gap-1"
        >
          <FaLink /> View Project
        </a>
      )}
    </div>
  );
}

function ContactList() {
  return (
    <ul className="space-y-3 text-xs">
      <li className="flex items-center gap-2 p-2 bg-gray-100 dark:bg-[#3A3B3C] rounded-md">
        <FaEnvelope className="text-blue-500" />
        ananovanunez8@gmail.com
      </li>

      <li className="flex items-center gap-2 p-2 bg-gray-100 dark:bg-[#3A3B3C] rounded-md">
        <FaPhone className="text-green-500" />
        09772891075
      </li>

      <li className="flex items-center gap-2 p-2 bg-gray-100 dark:bg-[#3A3B3C] rounded-md">
        <FaGithub />
        <a
          href="https://github.com/annz00"
          className="text-blue-500 underline"
          target="_blank"
        >
          github.com/annz00
        </a>
      </li>
    </ul>
  );
}
