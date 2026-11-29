import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects } from '@/lib/projects';

type ProjectPageProps = {
    params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
    return projects.map(({ slug }) => ({ slug }));
}

const isConfiguredLink = (url?: string) =>
    Boolean(url && url.startsWith('https://') && !url.includes('['));

const projectLinkClassName =
    'inline-flex rounded-full border border-orange-300/25 bg-orange-300/5 px-4 py-2 font-medium text-orange-200 transition hover:border-orange-300/50 hover:bg-orange-500/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A2520]';

export default async function ProjectDetailsPage({ params }: ProjectPageProps) {
    const { slug } = await params;
    const project = projects.find((item) => item.slug === slug);

    if (!project) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-[#101713] px-4 py-14 text-white">
            <article className="container mx-auto max-w-4xl">
                <Link
                    href="/#projects"
                    className="text-sm font-medium text-orange-300 transition hover:text-orange-200"
                >
                    ← Back to projects
                </Link>

                <div className="relative mt-6 h-64 overflow-hidden rounded-2xl border border-[#3C5044]/80 sm:h-96">
                    <Image
                        src={project.image}
                        alt={project.name}
                        fill
                        priority
                        sizes="(max-width: 768px) 100vw, 896px"
                        className="object-cover"
                    />
                </div>

                <header className="mt-8">
                    <p className="text-sm font-medium uppercase tracking-wider text-orange-300">
                        Featured project
                    </p>
                    <h1 className="mt-2 text-3xl font-bold md:text-5xl">
                        {project.name}
                    </h1>
                    <p className="mt-4 leading-relaxed text-gray-300">
                        {project.description}
                    </p>
                </header>

                <section className="mt-8 rounded-2xl border border-[#3C5044]/80 bg-[#1A2520] p-6">
                    <h2 className="text-xl font-semibold">Technology stack</h2>
                    <ul className="mt-4 flex flex-wrap gap-2">
                        {project.techStack.map((technology) => (
                            <li
                                key={technology}
                                className="rounded-full border border-[#3C5044]/80 bg-[#101713] px-3 py-1 text-sm text-gray-300"
                            >
                                {technology}
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="mt-6 grid gap-6 sm:grid-cols-2">
                    <div className="rounded-2xl border border-[#3C5044]/80 bg-[#1A2520] p-6">
                        <h2 className="text-xl font-semibold">Project links</h2>
                        <div className="mt-4 flex flex-wrap items-start gap-3 text-sm">
                            {isConfiguredLink(project.liveLink) ? (
                                <Link
                                    href={project.liveLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={projectLinkClassName}
                                >
                                    View live project →
                                </Link>
                            ) : (
                                <p className="text-gray-400">
                                    Live project link not added yet
                                </p>
                            )}
                            {isConfiguredLink(project.githubClient) ? (
                                <Link
                                    href={project.githubClient}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={projectLinkClassName}
                                >
                                    Client repository →
                                </Link>
                            ) : (
                                <p className="text-gray-400">
                                    Client repository link not added yet
                                </p>
                            )}
                            {project.githubServer &&
                                isConfiguredLink(project.githubServer) && (
                                    <Link
                                        href={project.githubServer}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={projectLinkClassName}
                                    >
                                        Server repository →
                                    </Link>
                                )}
                        </div>
                    </div>

                    <div className="rounded-2xl border border-[#3C5044]/80 bg-[#1A2520] p-6">
                        <h2 className="text-xl font-semibold">
                            Challenges faced
                        </h2>
                        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-300">
                            {project.challenges.map((challenge) => (
                                <li key={challenge}>{challenge}</li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className="mt-6 rounded-2xl border border-[#3C5044]/80 bg-[#1A2520] p-6">
                    <h2 className="text-xl font-semibold">
                        Future improvements and plans
                    </h2>
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-300">
                        {project.futureImprovements.map((improvement) => (
                            <li key={improvement}>{improvement}</li>
                        ))}
                    </ul>
                </section>
            </article>
        </main>
    );
}
