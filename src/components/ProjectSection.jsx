import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
    {
        id: 1,
        title: "Insight Daily",
        description: "Your very own personalized AI newsletter. ",
        image: "/projects/project1.png",
        tags: ["Next.js", "Tailwind CSS", "Supabase", "Inngest", "AI APIs"],
        demoUrl: "https://ai-news-letter-insight-daily.vercel.app/signin",
        githubUrl: "https://github.com/Shresth-013/AI-NewsLetter-InsightDaily",
    },
    {
        id: 2,
        title: "AgriScan AI",
        description:
            " An AI-powered plant disease detection system that analyzes crop images using a CNN model to deliver real-time predictions. ",
        image: "/projects/project2.png",
        tags: ["React", "Tailwind CSS", "FastAPI", "MongoDB", "CNN", "Machine Learning"],
        demoUrl: "#",
        githubUrl: "https://github.com/Amankumar259/AGRI-SCAN",
    },
    {
        id: 3,
        title: "GEO Trails",
        description: "A country exploration app showcasing modern routing with React Router v7.",
        image: "/projects/project3.png",
        tags: ["React", "React Router v7", "Tailwind CSS", "APIs"],
        demoUrl: "https://geo-trails-app.vercel.app/",
        githubUrl: "https://github.com/Shresth-013/React-router-V7",
    },
];

export const ProjectSection = () => {
    return (
        <section id="projects" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                    {" "}
                    Featured <span className="text-primary"> Projects </span>
                </h2>
                <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                    Here are some of my projects — each built with care, attention to detail,
                    and performance in mind. And yes, more are on the way!
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, key) => (
                        <div
                            key={key}
                            className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover text-left"
                        >
                            <div className="h-48 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>

                            <div className="p-6">
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tags.map((tag) => (
                                        <span key={tag} className="px-2 py-1 text-xs font-medium border rounded-full bg-primary/20 text-secondary-foreground">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                                <p className="text-muted-foreground text-sm mb-4">
                                    {project.description}
                                </p>
                                <div className="flex justify-between items-center">
                                    <div className="flex space-x-3">
                                        <a
                                            href={project.demoUrl} aria-label={`${project.title} live demo`}
                                            target="_blank" rel="noopener noreferrer"
                                            className="text-foreground/80 hover:text-primary transition-colors duration-300"
                                        >
                                            <ExternalLink size={20} />
                                        </a>
                                        <a
                                            href={project.githubUrl} aria-label={`${project.title} source code on GitHub`}
                                            target="_blank" rel="noopener noreferrer"
                                            className="text-foreground/80 hover:text-primary transition-colors duration-300"
                                        >
                                            <Github size={20} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <a
                        className="stellar-button w-fit flex items-center mx-auto gap-2"
                        target="_blank" rel="noopener noreferrer"
                        href="https://github.com/Shresth-013"
                    >
                        Check My Github <ArrowRight size={16} />
                    </a>
                </div>
            </div>
        </section>

    );
};