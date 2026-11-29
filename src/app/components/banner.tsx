"use client";

import Image from "next/image";
import Link from "next/link";
import { GoDotFill } from "react-icons/go";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const skills = [
    "React",
    "Next.js",
    "JavaScript",
    "TypeScript",
    "Node.js",
    "Express",
    "MongoDB",
];

const BannerPage = () => {
    return (
        <section
            id="home"
            className="relative isolate overflow-hidden bg-[#101713] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
        >
            <div
                aria-hidden="true"
                className="pulse-glow pointer-events-none absolute -left-40 top-20 -z-10 h-80 w-80 rounded-full bg-orange-700/16 blur-[120px]"
            />
            <div
                aria-hidden="true"
                className="pulse-glow pointer-events-none absolute -right-40 bottom-0 -z-10 h-80 w-80 rounded-full bg-orange-500/10 blur-[120px]"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
            <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
                <div>
                    <span className="enter-left inline-flex items-center gap-2 rounded-full border border-orange-300/15 bg-orange-300/[0.04] px-4 py-2 text-xs font-medium text-gray-300 backdrop-blur sm:text-sm">
                        <GoDotFill className="text-orange-400" aria-hidden="true" />
                        Available for freelance work
                    </span>
                    <h1 className="enter-up mt-7 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl xl:text-7xl" style={{ animationDelay: "100ms" }}>
                        Building fast, scalable web products from{" "}
                        <span className="gradient-text">
                            database to pixel.
                        </span>
                    </h1>
                    <p className="enter-up mt-6 max-w-2xl text-base leading-7 text-gray-400 sm:text-lg sm:leading-8" style={{ animationDelay: "220ms" }}>
                        Hi, I&apos;m Redoan, a full-stack developer crafting performant
                        apps with React, Node.js, and cloud-native tooling. I turn complex
                        problems into clean, reliable products.
                    </p>

                    <div className="enter-up mt-8 flex flex-wrap gap-3" style={{ animationDelay: "340ms" }}>
                        <Link
                            href="/#projects"
                            className="cta-primary inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#101713]"
                        >
                            View my work <span aria-hidden="true">↗</span>
                        </Link>
                        <a
                            href="https://docs.google.com/document/d/19S6pgN_BfXkoZfZl4oxi3uPVA87vJagCdmb3MuuQrQI/export?format=pdf"
                            download
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cta-secondary inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#101713]"
                        >
                            Resume
                        </a>
                    </div>

                    <div className="enter-up mt-6 flex items-center gap-3" style={{ animationDelay: "420ms" }}>
                        <a
                            href="https://github.com/mdredoanhasan"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub profile"
                            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#34463B]/80 bg-white/3 text-gray-300 transition hover:border-orange-300/50 hover:bg-orange-500/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300"
                        >
                            <FaGithub size={19} aria-hidden="true" />
                        </a>
                        <a
                            href="https://linkedin.com/in/md-redoan-hasan"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn profile"
                            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#34463B]/80 bg-white/3 text-gray-300 transition hover:border-orange-300/50 hover:bg-orange-500/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300"
                        >
                            <FaLinkedinIn size={18} aria-hidden="true" />
                        </a>
                    </div>

                    <ul className="enter-up mt-10 flex flex-wrap gap-2" aria-label="Technologies" style={{ animationDelay: "500ms" }}>
                        {skills.map((skill) => (
                            <li
                                key={skill}
                                className="rounded-full border border-[#34463B]/80 bg-white/3 px-3.5 py-2 text-xs text-gray-300 sm:text-sm"
                            >
                                {skill}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="relative mx-auto w-full max-w-107.5 lg:max-w-none">
                    <div
                        aria-hidden="true"
                        className="absolute left-1/2 top-[42%] h-[62%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(232,121,66,0.24)_0%,rgba(183,75,37,0.14)_48%,transparent_76%)] blur-2xl"
                    />
                    <div className="float-slow relative mx-auto aspect-2/3 w-full">
                        <Image
                            src="/(Image)/banner.png"
                            alt="Portrait of Redoan Hasan"
                            fill
                            priority
                            sizes="(max-width: 1024px) 80vw, 430px"
                            className="object-contain object-center"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BannerPage;
