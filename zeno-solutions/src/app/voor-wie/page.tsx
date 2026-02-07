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

const audiences = [
    {
        id: "recruitmentbureaus",
        title: "Recruitmentbureaus",
        subtitle: "5–25 recruiters",
        problem: "Je team groeit, maar je processen schalen niet mee. Handmatige screening kost uren per dag, je ATS werkt tegen je, en je mist topkandidaten omdat je simpelweg niet snel genoeg bent.",
        results: [
            "30% snellere time-to-hire",
            "15+ uur besparing per recruiter per week",
            "Hogere quality-of-hire door betere matching",
        ],
        why: "Een ATS dat meegroeit met je team, gecombineerd met AI die het zware werk doet. Zo kunnen je recruiters focussen op wat ze het beste doen: gesprekken voeren en relaties bouwen.",
    },
    {
        id: "uitzendbureaus",
        title: "Uitzendbureaus",
        subtitle: "Hoog volume, strakke marges",
        problem: "Volume is alles, maar je team kan niet sneller. Elke minuut die je besteedt aan administratie is een minuut die je niet besteedt aan placements. En bij strakke marges telt elke placement.",
        results: [
            "50% snellere placements op hoog-volume rollen",
            "Automatische kandidaat-matching voor bulk vacatures",
            "Real-time overzicht van je hele pipeline",
        ],
        why: "Wij automatiseren de repetitieve taken zodat jouw team meer placements kan maken zonder uitbreiding. Schaal je output, niet je overhead.",
    },
    {
        id: "zzp-recruiters",
        title: "ZZP-Recruiters",
        subtitle: "Solo, maar serieus",
        problem: "Als zzp'er is tijd je schaarsste resource. Je bent sourcer, screener, account manager én administrator tegelijk. Er is simpelweg geen ruimte voor inefficiëntie.",
        results: [
            "Doe het werk van 2-3 recruiters als solo operator",
            "Professionele uitstraling met enterprise-level tooling",
            "Focus op high-value activiteiten, automatiseer de rest",
        ],
        why: "Krijg toegang tot dezelfde automatisering als grote bureaus, maar afgestemd op jouw specifieke workflow. Geen overkill, geen gedoe — gewoon effectief.",
    },
];

export default function VoorWie() {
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
                                Voor Wie
                            </motion.span>
                            <motion.h1
                                variants={fadeInUp}
                                className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
                            >
                                Gebouwd voor recruitment professionals
                            </motion.h1>
                            <motion.p
                                variants={fadeInUp}
                                className="text-xl text-gray-300"
                            >
                                Onze oplossing is specifiek ontworpen voor recruitmentbureaus,
                                uitzendbureaus en professionele zzp-recruiters in Nederland.
                            </motion.p>
                        </motion.div>
                    </div>
                </section>

                {/* Audience Sections */}
                {audiences.map((audience, index) => (
                    <section
                        key={audience.id}
                        id={audience.id}
                        className={`py-20 lg:py-32 ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
                    >
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <motion.div
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: "-100px" }}
                                variants={staggerContainer}
                                className="grid lg:grid-cols-2 gap-12 items-start"
                            >
                                <div>
                                    <motion.div variants={fadeInUp} className="mb-8">
                                        <span className="text-sm font-medium text-blue-600 uppercase tracking-wider">
                                            {audience.subtitle}
                                        </span>
                                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">
                                            {audience.title}
                                        </h2>
                                    </motion.div>

                                    <motion.div variants={fadeInUp} className="mb-8">
                                        <h3 className="text-lg font-semibold text-gray-900 mb-3">
                                            Het Probleem
                                        </h3>
                                        <p className="text-gray-600">{audience.problem}</p>
                                    </motion.div>

                                    <motion.div variants={fadeInUp}>
                                        <h3 className="text-lg font-semibold text-gray-900 mb-3">
                                            Waarom Zeno Werkt
                                        </h3>
                                        <p className="text-gray-600">{audience.why}</p>
                                    </motion.div>
                                </div>

                                <motion.div
                                    variants={fadeInUp}
                                    className="bg-blue-600 rounded-2xl p-8 text-white"
                                >
                                    <h3 className="text-lg font-semibold mb-6">Concrete Resultaten</h3>
                                    <ul className="space-y-4">
                                        {audience.results.map((result, i) => (
                                            <li key={i} className="flex items-start gap-3">
                                                <svg
                                                    className="w-6 h-6 text-blue-200 flex-shrink-0 mt-0.5"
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
                                                <span>{result}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            </motion.div>
                        </div>
                    </section>
                ))}

                {/* CTA */}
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
                                className="text-3xl sm:text-4xl font-bold text-white mb-6"
                            >
                                Herken je dit?
                            </motion.h2>
                            <motion.p
                                variants={fadeInUp}
                                className="text-lg text-gray-300 mb-8"
                            >
                                Plan een gratis AI Opportunity Scan en ontdek hoe wij jouw
                                specifieke situatie kunnen verbeteren.
                            </motion.p>
                            <motion.div variants={fadeInUp}>
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-gray-900 bg-white rounded-full hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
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
