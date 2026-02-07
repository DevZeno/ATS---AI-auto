import Link from "next/link";

const footerLinks = {
    diensten: [
        { href: "/oplossing", label: "ATS + AI" },
        { href: "/voor-wie", label: "Voor Wie" },
        { href: "/contact", label: "AI Opportunity Scan" },
    ],
    bedrijf: [
        { href: "/case-studies", label: "Case Studies" },
        { href: "/over-ons", label: "Over Zeno" },
        { href: "/contact", label: "Contact" },
    ],
};

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="inline-block">
                            <span className="text-xl font-bold">
                                Zeno<span className="text-blue-400">Solutions</span>
                            </span>
                        </Link>
                        <p className="mt-4 text-gray-400 max-w-md">
                            Wij helpen recruitmentbureaus, uitzendbureaus en zzp-recruiters in
                            Nederland om 30–50% sneller placements te maken door hun ATS,
                            CV-screening en matching te automatiseren met AI.
                        </p>
                        <div className="mt-6 flex gap-4">
                            <a
                                href="https://www.linkedin.com/company/zenosolutions"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-white transition-colors"
                                aria-label="LinkedIn"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Diensten */}
                    <div>
                        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
                            Diensten
                        </h3>
                        <ul className="mt-4 space-y-3">
                            {footerLinks.diensten.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Bedrijf */}
                    <div>
                        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
                            Bedrijf
                        </h3>
                        <ul className="mt-4 space-y-3">
                            {footerLinks.bedrijf.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-12 pt-8 border-t border-gray-800">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-sm text-gray-400">
                            © {new Date().getFullYear()} Zeno Solutions. Alle rechten
                            voorbehouden.
                        </p>
                        <div className="flex gap-6 text-sm text-gray-400">
                            <Link href="/privacy" className="hover:text-white transition-colors">
                                Privacybeleid
                            </Link>
                            <Link href="/voorwaarden" className="hover:text-white transition-colors">
                                Algemene Voorwaarden
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
