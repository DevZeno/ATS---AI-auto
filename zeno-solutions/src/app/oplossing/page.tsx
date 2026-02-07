"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const atsFeatures = [
    {
        title: "Custom Workflows",
        description: "Elk recruitmentbureau werkt anders. Wij bouwen workflows die passen bij jouw proces, niet andersom.",
    },
    {
        title: "Volledige Kandidaat Pipeline",
        description: "Van eerste contact tot placement, alles in één overzichtelijk dashboard met real-time updates.",
    },
    {
        title: "Integraties op Maat",
        description: "Koppeling met je vacatureplatforms, LinkedIn, e-mail en agenda. Alles werkt samen.",
    },
    {
        title: "Rapportages & Inzichten",
        description: "Zie in één oogopslag je conversieratio's, doorlooptijden en team performance.",
    },
];

const aiCapabilities = [
    {
        icon: "🔍",
        title: "AI CV-Screening",
        description: "Onze AI leest en beoordeelt CV's op basis van jouw specifieke criteria. Binnen seconden weet je welke kandidaten interessant zijn.",
    },
    {
        icon: "🎯",
        title: "Slimme Matching",
        description: "Automatische matching van kandidaten op vacatures op basis van skills, ervaring én cultuurfit.",
    },
    {
        icon: "📧",
        title: "Geautomatiseerde Outreach",
        description: "Gepersonaliseerde berichten naar kandidaten, automatisch verstuurd op het juiste moment.",
    },
    {
        icon: "📝",
        title: "Interview Notities",
        description: "AI genereert samenvattingen van gesprekken zodat je team altijd op de hoogte is.",
    },
    {
        icon: "⚡",
        title: "Automatische Opvolging",
        description: "Geen kandidaat valt meer tussen wal en schip. Automatische reminders en follow-ups.",
    },
    {
        icon: "📊",
        title: "Predictive Analytics",
        description: "Voorspel welke kandidaten de meeste kans op succes hebben op basis van historische data.",
    },
];

const forWhom = [
    { label: "Recruitmentbureaus met 5-25 recruiters", suitable: true },
    { label: "Uitzendbureaus met hoog volume", suitable: true },
    { label: "Professionele zzp-recruiters", suitable: true },
    { label: "Bureaus die willen groeien zonder extra FTE", suitable: true },
    { label: "Corporate in-house recruitment", suitable: false },
    { label: "Bureaus die tevreden zijn met hun huidige tempo", suitable: false },
];

export default function Oplossing() {
    return (
        <>
            <Navbar />
            <main className="overflow-hidden">
                {/* Hero */}
                <section className="pt-32 pb-20 lg:pt-40 lg:pb-32 bg-gradient-to-br from-gray-900 via-gray-900 to-blue-900 text-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={staggerContainer}
                            className="max-w-3xl"
                        >
                            <motion.span
                                variants={fadeInUp}
                                className="inline-block px-4 py-1.5 bg-blue-600/20 text-blue-400 rounded-full text-sm font-medium mb-6"
                            >
                                Onze Oplossing
                            </motion.span>
                            <motion.h1
                                variants={fadeInUp}
                                className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
                            >
                                ATS + AI, volledig geïntegreerd
                            </motion.h1>
                            <motion.p
                                variants={fadeInUp}
                                className="text-xl text-gray-300"
                            >
                                Geen losse tools die je aan elkaar moet knopen. Wij leveren een
                                compleet systeem dat screening, matching en opvolging
                                automatiseert — gebouwd voor recruitment in Nederland.
                            </motion.p>
                        </motion.div>
                    </div>
                </section>

                {/* ATS Architecture */}
                <section className="py-20 lg:py-32 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-100px" }}
                            variants={staggerContainer}
                        >
                            <motion.h2
                                variants={fadeInUp}
                                className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
                            >
                                Custom ATS: Antigravity
                            </motion.h2>
                            <motion.p
                                variants={fadeInUp}
                                className="text-lg text-gray-600 mb-12 max-w-2xl"
                            >
                                Ons eigen ATS is gebouwd van de grond af aan, geoptimaliseerd
                                voor snelheid en flexibiliteit. Geen legacy, geen beperkingen.
                            </motion.p>
                        </motion.div>

                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-100px" }}
                            variants={staggerContainer}
                            className="grid md:grid-cols-2 gap-8"
                        >
                            {atsFeatures.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    variants={fadeInUp}
                                    className="bg-gray-50 rounded-2xl p-8 hover:bg-gray-100 transition-colors"
                                >
                                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600">{feature.description}</p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* AI Capabilities */}
                <section className="py-20 lg:py-32 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-100px" }}
                            variants={staggerContainer}
                            className="text-center mb-16"
                        >
                            <motion.h2
                                variants={fadeInUp}
                                className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
                            >
                                AI die écht werk uit handen neemt
                            </motion.h2>
                            <motion.p
                                variants={fadeInUp}
                                className="text-lg text-gray-600 max-w-2xl mx-auto"
                            >
                                Geen buzzwords, maar concrete automatisering die je team uren
                                per dag bespaart.
                            </motion.p>
                        </motion.div>

                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-100px" }}
                            variants={staggerContainer}
                            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
                        >
                            {aiCapabilities.map((cap, index) => (
                                <motion.div
                                    key={index}
                                    variants={fadeInUp}
                                    className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
                                >
                                    <div className="text-3xl mb-4">{cap.icon}</div>
                                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                        {cap.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm">{cap.description}</p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* For Whom */}
                <section className="py-20 lg:py-32 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <motion.div
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: "-100px" }}
                                variants={staggerContainer}
                            >
                                <motion.h2
                                    variants={fadeInUp}
                                    className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6"
                                >
                                    Voor wie is dit geschikt?
                                </motion.h2>
                                <motion.p
                                    variants={fadeInUp}
                                    className="text-lg text-gray-600 mb-8"
                                >
                                    Onze oplossing is specifiek ontwikkeld voor professionele
                                    recruitmentbureaus die serieus willen groeien.
                                </motion.p>
                            </motion.div>

                            <motion.div
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: "-100px" }}
                                variants={staggerContainer}
                                className="space-y-4"
                            >
                                {forWhom.map((item, index) => (
                                    <motion.div
                                        key={index}
                                        variants={fadeInUp}
                                        className={`flex items-center gap-4 p-4 rounded-xl ${item.suitable ? "bg-green-50" : "bg-gray-50"
                                            }`}
                                    >
                                        <div
                                            className={`w-8 h-8 rounded-full flex items-center justify-center ${item.suitable
                                                ? "bg-green-100 text-green-600"
                                                : "bg-gray-200 text-gray-400"
                                                }`}
                                        >
                                            {item.suitable ? (
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                            ) : (
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                            )}
                                        </div>
                                        <span
                                            className={item.suitable ? "text-gray-900" : "text-gray-500"}
                                        >
                                            {item.label}
                                        </span>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-20 lg:py-32 bg-blue-600">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={staggerContainer}
                        >
                            <motion.h2
                                variants={fadeInUp}
                                className="text-3xl sm:text-4xl font-bold text-white mb-6"
                            >
                                Ontdek wat mogelijk is voor jouw bureau
                            </motion.h2>
                            <motion.div variants={fadeInUp}>
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-blue-600 bg-white rounded-full hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                                >
                                    Plan een gratis AI Opportunity Scan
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
