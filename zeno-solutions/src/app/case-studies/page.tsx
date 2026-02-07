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
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15 },
    },
};

const caseStudies = [
    {
        title: "TalentForce: 20 uur per week besparing",
        category: "Recruitmentbureau",
        challenge: "Handmatige screening van honderden CV's per week zorgde voor een bottleneck in de groei.",
        solution: "Implementatie van AI-gedreven CV-screening en een custom ATS workflow.",
        result: "Time-to-hire verlaagd met 30%, 20 uur per week bespaard per recruiter.",
        image: "🔍"
    },
    {
        title: "FlexWerkt: Conversie naar 45%",
        category: "Uitzendbureau",
        challenge: "Lage conversie van kandidaat naar placement door trage opvolging en matige matching.",
        solution: "Automatische matching engine en instant-outreach via WhatsApp en E-mail.",
        result: "Conversieratio van 15% naar 45% gestegen binnen 2 maanden.",
        image: "🎯"
    },
    {
        title: "TechConnect: Schaalbaar zonder extra overhead",
        category: "Groeiend Bureau",
        challenge: "Wilde groeien naar 10 recruiters maar had geen gestroomlijnde systemen.",
        solution: "Full-stack automatisering van de complete pipeline: van sourcing tot onboarding.",
        result: "Omzet verdubbeld zonder extra administratief personeel aan te nemen.",
        image: "📈"
    }
];

export default function CaseStudies() {
    return (
        <>
            <Navbar />
            <main className="overflow-hidden">
                {/* Hero */}
                <section className="pt-32 pb-20 lg:pt-40 lg:pb-32 bg-gray-900 text-white">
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
                                Case Studies
                            </motion.span>
                            <motion.h1
                                variants={fadeInUp}
                                className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
                            >
                                Echte resultaten voor Nederlandse bureaus
                            </motion.h1>
                            <motion.p
                                variants={fadeInUp}
                                className="text-xl text-gray-300"
                            >
                                Ontdek hoe wij andere recruitmentprofessionals hebben geholpen hun processen te transformeren en hun output te maximaliseren.
                            </motion.p>
                        </motion.div>
                    </div>
                </section>

                {/* Case Studies Grid */}
                <section className="py-20 lg:py-32 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid lg:grid-cols-3 gap-8">
                            {caseStudies.map((study, index) => (
                                <motion.div
                                    key={index}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, margin: "-100px" }}
                                    variants={fadeInUp}
                                    className="bg-gray-50 rounded-3xl p-8 border border-gray-100 hover:border-blue-200 transition-colors shadow-sm"
                                >
                                    <div className="text-4xl mb-6">{study.image}</div>
                                    <span className="text-sm font-medium text-blue-600 uppercase tracking-wider mb-2 block">
                                        {study.category}
                                    </span>
                                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                                        {study.title}
                                    </h2>
                                    <div className="space-y-4 mb-8">
                                        <div>
                                            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-tight">Uitdaging</h3>
                                            <p className="text-gray-600 mt-1">{study.challenge}</p>
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-tight">Oplossing</h3>
                                            <p className="text-gray-600 mt-1">{study.solution}</p>
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-tight">Resultaat</h3>
                                            <p className="text-blue-600 font-medium mt-1">{study.result}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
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
                                Wil jij ook deze resultaten?
                            </motion.h2>
                            <motion.div variants={fadeInUp}>
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-blue-600 bg-white rounded-full hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                                >
                                    Start je eigen succesverhaal →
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
