"use client";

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

const scanSteps = [
    "We analyseren je huidige recruitmentproces",
    "We identificeren concrete automatiseringskansen",
    "Je krijgt een helder overzicht van potentiële tijdsbesparing",
    "Geen verkoopdruk — je beslist zelf of je verder wilt",
];

export default function Contact() {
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
                                Contact
                            </motion.span>
                            <motion.h1
                                variants={fadeInUp}
                                className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
                            >
                                Plan een gratis AI Opportunity Scan
                            </motion.h1>
                            <motion.p
                                variants={fadeInUp}
                                className="text-xl text-gray-300"
                            >
                                In 30 minuten ontdek je hoeveel tijd en geld jij kunt besparen
                                met recruitment automatisering. Geen verkooppraatjes,
                                concrete analyse.
                            </motion.p>
                        </motion.div>
                    </div>
                </section>

                {/* Content */}
                <section className="py-20 lg:py-32 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
                            {/* Info */}
                            <motion.div
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={staggerContainer}
                            >
                                <motion.h2
                                    variants={fadeInUp}
                                    className="text-3xl font-bold text-gray-900 mb-6"
                                >
                                    Wat is de AI Opportunity Scan?
                                </motion.h2>
                                <motion.p
                                    variants={fadeInUp}
                                    className="text-lg text-gray-600 mb-8"
                                >
                                    Een vrijblijvend gesprek van 30 minuten waarin we samen kijken naar
                                    je huidige recruitmentproces en concrete kansen voor
                                    automatisering identificeren.
                                </motion.p>

                                <motion.ul variants={staggerContainer} className="space-y-4 mb-8">
                                    {scanSteps.map((step, index) => (
                                        <motion.li
                                            key={index}
                                            variants={fadeInUp}
                                            className="flex items-start gap-3"
                                        >
                                            <svg
                                                className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5"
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
                                            <span className="text-gray-700">{step}</span>
                                        </motion.li>
                                    ))}
                                </motion.ul>

                                <motion.div
                                    variants={fadeInUp}
                                    className="bg-gray-50 rounded-xl p-6"
                                >
                                    <h3 className="font-semibold text-gray-900 mb-2">
                                        Direct contact?
                                    </h3>
                                    <p className="text-gray-600 mb-4">
                                        Liever eerst even bellen of mailen? Dat kan natuurlijk ook.
                                    </p>
                                    <div className="space-y-2 text-gray-700">
                                        <p>
                                            <span className="font-medium">E-mail:</span>{" "}
                                            <a
                                                href="mailto:info@zenosolutions.nl"
                                                className="text-blue-600 hover:underline"
                                            >
                                                info@zenosolutions.nl
                                            </a>
                                        </p>
                                        <p>
                                            <span className="font-medium">Telefoon:</span>{" "}
                                            <a
                                                href="tel:+31612345678"
                                                className="text-blue-600 hover:underline"
                                            >
                                                +31 6 12 34 56 78
                                            </a>
                                        </p>
                                    </div>
                                </motion.div>
                            </motion.div>

                            {/* Google Calendar Appointment Scheduling */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="bg-gray-50 rounded-2xl p-8 lg:p-12"
                            >
                                <div className="text-center">
                                    <h3 className="text-xl font-semibold text-gray-900 mb-4">
                                        Plan je gesprek
                                    </h3>
                                    <p className="text-gray-600 mb-8">
                                        Kies een moment dat jou uitkomt via Google Calendar.
                                    </p>

                                    {/* Google Calendar Embed */}
                                    <div className="bg-white rounded-xl overflow-hidden mb-6 shadow-sm">
                                        <iframe
                                            src="https://calendar.google.com/calendar/appointments/schedules/YOUR_SCHEDULE_ID?gv=true"
                                            style={{ border: 0 }}
                                            width="100%"
                                            height="600"
                                            frameBorder="0"
                                            title="Google Calendar Afspraak Planner"
                                            className="w-full"
                                        />
                                    </div>

                                    <p className="text-gray-400 text-xs mb-4">
                                        Werkt niet? Gebruik de directe link hieronder.
                                    </p>

                                    {/* Fallback button */}
                                    <a
                                        href="https://calendar.google.com/calendar/appointments/schedules/YOUR_SCHEDULE_ID"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-blue-600 rounded-full hover:bg-blue-700 transition-colors"
                                    >
                                        <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M19.5 3h-15A1.5 1.5 0 003 4.5v15A1.5 1.5 0 004.5 21h15a1.5 1.5 0 001.5-1.5v-15A1.5 1.5 0 0019.5 3zM12 17.25a.75.75 0 110 1.5.75.75 0 010-1.5zm0-10.5a3.75 3.75 0 013.75 3.75c0 1.5-.75 2.25-1.5 3v.75a.75.75 0 01-1.5 0v-1.125a.75.75 0 01.375-.649c.845-.489 1.125-.885 1.125-1.476a2.25 2.25 0 10-4.5 0 .75.75 0 01-1.5 0A3.75 3.75 0 0112 6.75z" />
                                        </svg>
                                        Open Google Calendar →
                                    </a>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
