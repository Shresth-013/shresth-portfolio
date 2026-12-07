import { useState } from "react";
import { cn } from "@/lib/utils";
import { skills } from "@/data/skills";

// Filter chips are derived from the data (first-seen order), so a new category appears automatically.
// (Phase 5 replaces this filter with grouped cards.)
const categories = ["all", ...new Set(skills.map((skill) => skill.category))];

const SkillIcons = ({ icons }) => {
    const rendered = icons.map((item, i) => {
        const Icon = item.Icon;
        return <Icon key={i} className={item.className} style={item.style} />;
    });
    return rendered.length > 1 ? (
        <span className="flex items-center gap-1">{rendered}</span>
    ) : (
        rendered
    );
};

export const SkillSection = () => {

    const [activeCategory, setActiveCategory] = useState("all");

    const filteredSkills = skills.filter(
        (skill) => activeCategory === "all" || skill.category === activeCategory

    );

    return (<section id="skills" className="py-24 px-4 relative bg-secondary/30">
        <div className="container mx-auto max-w-5xl">
           <h2 className="reveal text-3xl md:text-4xl font-bold mb-12 text-center">
                My <span className="text-primary"> Skills</span>
            </h2>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        aria-pressed={activeCategory === category}
                        className={cn(
                            "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                            activeCategory === category
                                ? "bg-primary text-primary-foreground"
                                : "bg-secondary/70 text-foreground hover:bg-secondary"
                        )}
                    >
                        {category} </button>
                ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredSkills.map((skill) => (
                    <div key={skill.name} className="bg-card p-2 rounded-lg shadow-xs card-hover ">
                        <div className="text-right mt-1 mb-4">
                            <span className="text-sm text-muted-foreground">
                                <SkillIcons icons={skill.icons} />
                            </span>
                        </div>
                        <div className="text-left pb-2">
                            <h3 className="font-semibold text-base">
                                {skill.name} </h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
    );
};