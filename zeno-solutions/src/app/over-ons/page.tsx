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

const values = [
    {
        icon: "🎯",
        title: "Resultaat boven technologie",
        description: "AI is geen doel op zich. Het gaat om snellere placements, betere kandidaten en meer ruimte voor wat écht telt.",
    },
    {
        icon: "🤝",
        title: "Partner, geen leverancier",
        description: "Wij bouwen langetermijnrelaties. Jouw succes is ons succes. Daarom denken we mee, niet alleen uit.",
    },
    {
        icon: "🇳🇱",
        title: "Gebouwd voor Nederland",
        description: "AVG-compliant, Nederlandse support, en begrip van de lokale recruitmentmarkt. Geen Amerikaanse one-size-fits-all.",
    },
    {
        icon: "⚡",
        title: "Snelheid zonder shortcuts",
        description: "Live binnen 21 dagen, maar zonder concessies aan kwaliteit. Elke implementatie is maatwerk.",
    },
];

export default function OverOns() {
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
                                Over Zeno Solutions
                            </motion.span>
                            <motion.h1
                                variants={fadeInUp}
                                className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
                            >
                                Recruitment slimmer maken
                            </motion.h1>
                            <motion.p
                                variants={fadeInUp}
                                className="text-xl text-gray-300"
                            >
                                Wij geloven dat recruiters te veel tijd besteden aan taken die
                                geautomatiseerd kunnen worden. Onze missie: die tijd teruggeven
                                aan wat écht waarde toevoegt.
                            </motion.p>
                        </motion.div>
                    </div>
                </section>

                {/* Mission */}
                <section className="py-20 lg:py-32 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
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
                                    Onze Missie
                                </motion.h2>
                                <motion.p
                                    variants={fadeInUp}
                                    className="text-lg text-gray-600 mb-6"
                                >
                                    Recruitmentbureaus in Nederland helpen om 30–50% sneller
                                    placements te maken door hun ATS, CV-screening en matching te
                                    automatiseren met AI — zonder extra recruiters aan te nemen.
                                </motion.p>
                                <motion.p
                                    variants={fadeInUp}
                                    className="text-lg text-gray-600"
                                >
                                    Wij bouwen geen generieke software. Elke oplossing is
                                    maatwerk, afgestemd op jouw specifieke processen en
                                    doelstellingen. Want geen twee recruitmentbureaus werken
                                    hetzelfde.
                                </motion.p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="bg-gray-50 rounded-2xl p-8 lg:p-12"
                            >
                                <div className="text-5xl font-bold text-blue-600 mb-4">21</div>
                                <p className="text-xl font-semibold text-gray-900 mb-2">
                                    Dagen tot live
                                </p>
                                <p className="text-gray-600">
                                    Van intake tot werkend systeem. Snel, maar zonder in te
                                    leveren op kwaliteit.
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Values */}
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
                                Waar wij voor staan
                            </motion.h2>
                        </motion.div>

                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-100px" }}
                            variants={staggerContainer}
                            className="grid sm:grid-cols-2 gap-8"
                        >
                            {values.map((value, index) => (
                                <motion.div
                                    key={index}
                                    variants={fadeInUp}
                                    className="bg-white rounded-2xl p-8 shadow-sm"
                                >
                                    <div className="text-3xl mb-4">{value.icon}</div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                                        {value.title}
                                    </h3>
                                    <p className="text-gray-600">{value.description}</p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* Approach */}
                <section className="py-20 lg:py-32 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-100px" }}
                            variants={staggerContainer}
                            className="max-w-3xl mx-auto text-center"
                        >
                            <motion.h2
                                variants={fadeInUp}
                                className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6"
                            >
                                Agency-first, niet persoonlijk merk
                            </motion.h2>
                            <motion.p
                                variants={fadeInUp}
                                className="text-lg text-gray-600 mb-6"
                            >
                                Zeno Solutions is geen one-man-show. Wij zijn een team van
                                specialisten in recruitment technologie, AI-automatisering en
                                procesoptimalisatie. Geen ego's, wel resultaten.
                            </motion.p>
                            <motion.p
                                variants={fadeInUp}
                                className="text-lg text-gray-600"
                            >
                                Onze focus ligt op schaalbaarheid en impact. Niet op
                                thought-leadership of LinkedIn-content. Wij bouwen liever
                                systemen die werken dan presentaties die indruk maken.
                            </motion.p>
                        </motion.div>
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
                                Klaar om kennis te maken?
                            </motion.h2>
                            <motion.div variants={fadeInUp}>
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-blue-600 bg-white rounded-full hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                                >
                                    Plan een kennismakingsgesprek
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
