"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

// Problem items
const problems = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: "Te veel CV's",
    description: "Uren besteed aan het doorspitten van honderden CV's om de juiste kandidaten te vinden.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
    title: "Handmatige screening",
    description: "Elke kandidaat handmatig beoordelen kost tijd die je aan gesprekken zou kunnen besteden.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    title: "Chaotische pipelines",
    description: "Kandidaten raken zoek in spreadsheets en e-mails. Geen overzicht, geen controle.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "ATS werkt tegen je",
    description: "Verouderde systemen die meer werk opleveren dan ze besparen.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Te weinig tijd voor kandidaten",
    description: "Administratie eet al je tijd op. Je komt niet toe aan wat echt telt: gesprekken voeren.",
  },
];

// Solution features
const solutionFeatures = [
  "Custom ATS (Antigravity) op maat voor jouw proces",
  "AI CV-screening die binnen seconden matcht",
  "Slimme kandidatenmatching op basis van skills en cultuur",
  "Automatische outreach en opvolging",
  "AI interview samenvattingen en notities",
];

// Results/KPIs
const kpis = [
  { value: "30–50%", label: "Snellere placements" },
  { value: "15–25 uur", label: "Tijdsbesparing per recruiter per week" },
  { value: "100%", label: "Focus op gesprekken, niet administratie" },
];

// Steps
const steps = [
  {
    step: "01",
    title: "Intake & Analyse",
    description: "We analyseren je huidige recruitmentproces en identificeren kansen voor automatisering.",
  },
  {
    step: "02",
    title: "ATS Setup",
    description: "We bouwen je custom ATS met de juiste workflows en integraties voor jouw bureau.",
  },
  {
    step: "03",
    title: "AI Automatisering",
    description: "We implementeren AI voor CV-screening, matching en outreach. Alles afgestemd op jouw criteria.",
  },
  {
    step: "04",
    title: "Live binnen 21 dagen",
    description: "Binnen 3 weken draait je nieuwe systeem en zie je de eerste resultaten.",
  },
];

// Trust items
const trustItems = [
  { icon: "🇳🇱", text: "Gebouwd voor recruitment in Nederland" },
  { icon: "🔒", text: "AVG-proof & volledig veilig" },
  { icon: "⚡", text: "Geen extra software nodig" },
  { icon: "📈", text: "Volledig schaalbaar met je groei" },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="overflow-hidden">
        {/* ===== HERO SECTION ===== */}
        <section className="relative min-h-screen flex items-center pt-20 lg:pt-0">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-gray-50 -z-10" />
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-100/50 to-transparent -z-10" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Hero Content */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
              >
                <motion.h1
                  variants={fadeInUp}
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight"
                >
                  Sneller placements maken{" "}
                  <span className="text-blue-600">zonder extra recruiters.</span>
                </motion.h1>
                <motion.p
                  variants={fadeInUp}
                  className="mt-6 text-lg sm:text-xl text-gray-600 max-w-xl"
                >
                  Zeno Solutions automatiseert jouw ATS, CV-screening en matching
                  met AI — zodat recruiters alleen nog met topkandidaten spreken.
                </motion.p>
                <motion.div
                  variants={fadeInUp}
                  className="mt-8 flex flex-col sm:flex-row gap-4"
                >
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center px-6 py-3.5 text-base font-medium text-white bg-blue-600 rounded-full hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-0.5"
                  >
                    Plan een gratis AI Opportunity Scan
                    <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                  <Link
                    href="/oplossing"
                    className="inline-flex items-center justify-center px-6 py-3.5 text-base font-medium text-gray-700 bg-white border border-gray-300 rounded-full hover:bg-gray-50 hover:border-gray-400 transition-all"
                  >
                    Bekijk hoe het werkt
                  </Link>
                </motion.div>
              </motion.div>

              {/* Hero Visual */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="relative"
              >
                <div className="relative bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
                  {/* Mock Dashboard */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <div className="space-y-4">
                    {/* Header bar */}
                    <div className="flex items-center justify-between">
                      <div className="h-4 w-32 bg-gray-200 rounded" />
                      <div className="h-8 w-24 bg-blue-600 rounded-lg" />
                    </div>
                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 mt-6">
                      <div className="bg-blue-50 rounded-xl p-4">
                        <div className="h-3 w-16 bg-blue-200 rounded mb-2" />
                        <div className="text-2xl font-bold text-blue-600">124</div>
                        <div className="h-2 w-20 bg-gray-200 rounded mt-1" />
                      </div>
                      <div className="bg-green-50 rounded-xl p-4">
                        <div className="h-3 w-16 bg-green-200 rounded mb-2" />
                        <div className="text-2xl font-bold text-green-600">38</div>
                        <div className="h-2 w-20 bg-gray-200 rounded mt-1" />
                      </div>
                      <div className="bg-purple-50 rounded-xl p-4">
                        <div className="h-3 w-16 bg-purple-200 rounded mb-2" />
                        <div className="text-2xl font-bold text-purple-600">12</div>
                        <div className="h-2 w-20 bg-gray-200 rounded mt-1" />
                      </div>
                    </div>
                    {/* Candidate cards */}
                    <div className="space-y-3 mt-4">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                          <div className="w-10 h-10 bg-gray-300 rounded-full" />
                          <div className="flex-1">
                            <div className="h-3 w-24 bg-gray-300 rounded mb-1" />
                            <div className="h-2 w-32 bg-gray-200 rounded" />
                          </div>
                          <div className={`px-3 py-1 rounded-full text-xs font-medium ${i === 1 ? "bg-green-100 text-green-700" : i === 2 ? "bg-blue-100 text-blue-700" : "bg-yellow-100 text-yellow-700"}`}>
                            {i === 1 ? "Match 94%" : i === 2 ? "Match 87%" : "Match 82%"}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                {/* Floating elements */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4 border border-gray-100"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">AI Screening</p>
                      <p className="text-xs text-gray-500">12 CV's gescreend</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ===== PROBLEM SECTION ===== */}
        <section className="py-20 lg:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <motion.h2
                variants={fadeInUp}
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900"
              >
                Recruitment groeit niet door harder werken —{" "}
                <span className="text-blue-600">maar slimmer werken</span>
              </motion.h2>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
            >
              {problems.map((problem, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="bg-gray-50 rounded-2xl p-6 lg:p-8 hover:bg-gray-100 transition-colors group"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {problem.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {problem.title}
                  </h3>
                  <p className="text-gray-600">{problem.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ===== SOLUTION SECTION ===== */}
        <section className="py-20 lg:py-32 bg-gray-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={staggerContainer}
              >
                <motion.span
                  variants={fadeInUp}
                  className="inline-block px-4 py-1.5 bg-blue-600/20 text-blue-400 rounded-full text-sm font-medium mb-6"
                >
                  Onze Oplossing
                </motion.span>
                <motion.h2
                  variants={fadeInUp}
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6"
                >
                  ATS + AI als service
                </motion.h2>
                <motion.p
                  variants={fadeInUp}
                  className="text-lg text-gray-300 mb-8"
                >
                  Zeno Solutions levert een volledig geautomatiseerd ATS
                  gecombineerd met AI-workflows die screening, matching en
                  opvolging uit handen nemen. Geen gedoe met losse tools of
                  complexe integraties.
                </motion.p>
                <motion.ul variants={staggerContainer} className="space-y-4">
                  {solutionFeatures.map((feature, index) => (
                    <motion.li
                      key={index}
                      variants={fadeInUp}
                      className="flex items-start gap-3"
                    >
                      <svg
                        className="w-6 h-6 text-blue-400 flex-shrink-0 mt-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-gray-200">{feature}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 lg:p-12">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                      <div className="text-3xl mb-2">📄</div>
                      <h4 className="font-semibold mb-1">CV Screening</h4>
                      <p className="text-sm text-blue-100">AI beoordeelt CV's op jouw criteria</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                      <div className="text-3xl mb-2">🎯</div>
                      <h4 className="font-semibold mb-1">Matching</h4>
                      <p className="text-sm text-blue-100">Automatische kandidaat-vacature match</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                      <div className="text-3xl mb-2">📧</div>
                      <h4 className="font-semibold mb-1">Outreach</h4>
                      <p className="text-sm text-blue-100">Gepersonaliseerde berichten op schaal</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                      <div className="text-3xl mb-2">📝</div>
                      <h4 className="font-semibold mb-1">Notities</h4>
                      <p className="text-sm text-blue-100">AI interview samenvattingen</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ===== RESULTS / KPI SECTION ===== */}
        <section className="py-20 lg:py-32 bg-blue-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid md:grid-cols-3 gap-8 lg:gap-12"
            >
              {kpis.map((kpi, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="text-center text-white"
                >
                  <div className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-2">
                    {kpi.value}
                  </div>
                  <div className="text-lg text-blue-100">{kpi.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ===== HOW IT WORKS SECTION ===== */}
        <section className="py-20 lg:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <motion.span
                variants={fadeInUp}
                className="inline-block px-4 py-1.5 bg-blue-100 text-blue-600 rounded-full text-sm font-medium mb-6"
              >
                Hoe het werkt
              </motion.span>
              <motion.h2
                variants={fadeInUp}
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900"
              >
                Van chaos naar controle in 4 stappen
              </motion.h2>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {steps.map((step, index) => (
                <motion.div key={index} variants={fadeInUp} className="relative">
                  <div className="text-6xl font-bold text-blue-100 mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">{step.description}</p>
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-blue-100 -translate-x-1/2" />
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ===== TRUST SECTION ===== */}
        <section className="py-20 lg:py-32 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {trustItems.map((item, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <p className="font-medium text-gray-900">{item.text}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ===== TESTIMONIALS SECTION ===== */}
        <section className="py-20 lg:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="text-center mb-16"
            >
              <motion.h2
                variants={fadeInUp}
                className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
              >
                Wat onze klanten zeggen
              </motion.h2>
              <motion.p
                variants={fadeInUp}
                className="text-lg text-gray-600 max-w-2xl mx-auto"
              >
                Recruitmentbureaus die al sneller placements maken met Zeno Solutions.
              </motion.p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid md:grid-cols-3 gap-8"
            >
              {/* Testimonial 1 */}
              <motion.div
                variants={fadeInUp}
                className="bg-gray-50 rounded-2xl p-8"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 mb-6">
                  &ldquo;Binnen 3 weken hadden we ons complete recruitmentproces geautomatiseerd.
                  We besparen nu 20 uur per week aan handmatige screening.&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-semibold">MV</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Martijn Visser</p>
                    <p className="text-sm text-gray-500">Directeur, TalentForce</p>
                  </div>
                </div>
              </motion.div>

              {/* Testimonial 2 */}
              <motion.div
                variants={fadeInUp}
                className="bg-gray-50 rounded-2xl p-8"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 mb-6">
                  &ldquo;De AI-matching is een game-changer. Onze recruiters spreken nu alleen nog
                  met kandidaten die echt passen. Conversieratio omhoog van 15% naar 45%.&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 font-semibold">SJ</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Sophie Jansen</p>
                    <p className="text-sm text-gray-500">Operations Manager, FlexWerkt</p>
                  </div>
                </div>
              </motion.div>

              {/* Testimonial 3 */}
              <motion.div
                variants={fadeInUp}
                className="bg-gray-50 rounded-2xl p-8"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 mb-6">
                  &ldquo;Als zzp-recruiter doe ik nu het werk van drie mensen. Zonder Zeno had ik
                  nooit kunnen opschalen naar het niveau waar ik nu zit.&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-purple-600 font-semibold">RB</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Rick de Boer</p>
                    <p className="text-sm text-gray-500">ZZP Recruiter, Tech sector</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ===== FINAL CTA SECTION ===== */}
        <section className="py-20 lg:py-32 bg-gray-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2
                variants={fadeInUp}
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
              >
                Klaar om sneller placements te maken?
              </motion.h2>
              <motion.p
                variants={fadeInUp}
                className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto"
              >
                Plan een gratis AI Opportunity Scan en ontdek hoeveel tijd en
                geld jij kunt besparen met recruitment automatisering.
              </motion.p>
              <motion.div variants={fadeInUp}>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-gray-900 bg-white rounded-full hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                >
                  Plan een gratis AI Opportunity Scan
                  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
