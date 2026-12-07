import { Mail, Phone, Linkedin, Github, FileText, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";

import { profile } from "@/data/profile";
import { getConnectLinks, mailtoLink, telLink } from "@/lib/links";

// Icon per outbound profile; the list itself (and which entries exist) comes from data/profile.js
const connectIcons = { linkedin: Linkedin, github: Github, resume: FileText };

export const ContactSection = () => {
    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const formRef = useRef();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            await emailjs.sendForm(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                formRef.current,
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            );

            toast({
                title: "Message sent!",
                description: "Thanks for reaching out — I'll get back to you within 24 hours.",
            });
            formRef.current.reset();
        } catch {
            toast({
                title: "Something went wrong !!.",
                description: `Please try emailing me directly at ${profile.email}`,
                variant: "destructive",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-24 px-4 relative bg-secondary/30">
            <div className="container mx-auto max-w-5xl">
                <h2 className="reveal text-3xl md:text-4xl font-bold mb-4 text-center">
                    Let's <span className="text-primary"> Connect</span>
                </h2>
                <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                    Open to internships, freelance projects, and full-time opportunities.
                    Whether you have a project in mind or just want to talk tech — I'm always up for it.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="reveal flex flex-col h-full">
                        <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
                        <div className="space-y-6 mt-12">
                            <div className="flex items-start space-x-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Mail className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h4 className="font-medium">Email</h4>
                                    <a
                                        href={mailtoLink()}
                                        className="text-muted-foreground hover:text-primary transition-colors"
                                    >
                                        {profile.email}
                                    </a>
                                </div>
                            </div>
                            {profile.phone && (
                                <div className="flex items-start space-x-4">
                                    <div className="p-3 rounded-full bg-primary/10">
                                        <Phone className="h-6 w-6 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="font-medium">Phone</h4>
                                        <a
                                            href={telLink()}
                                            className="text-muted-foreground hover:text-primary transition-colors"
                                        >
                                            {profile.phone}
                                        </a>
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="mt-16 space-y-4">
                            <h3 className="text-2xl font-semibold mb-6">Connect With Me</h3>
                            {getConnectLinks().map(({ key, label, href, text }) => {
                                const Icon = connectIcons[key];
                                return (
                                    <div key={key} className="flex items-start space-x-4">
                                        <div className="p-3 rounded-full bg-primary/10">
                                            <Icon className="h-6 w-6 text-primary" />
                                        </div>
                                        <div>
                                            <h4 className="font-medium">{label}</h4>
                                            <a href={href} target="_blank" rel="noopener noreferrer"
                                                className="text-muted-foreground hover:text-primary transition-colors">
                                                {text}
                                            </a>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="reveal bg-card p-8 rounded-lg shadow-xs">
                        <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>
                        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium mb-2">
                                    Your Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="Shresth Raj..."
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium mb-2">
                                    Your Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="xyz@gmail.com"
                                />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium mb-2">
                                    Your Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    rows={5}
                                    className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                                    placeholder="Hello, I'd like to talk about..."
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={cn("stellar-button w-full flex items-center justify-center gap-2")}
                            >
                                {isSubmitting ? "Sending..." : "Send Message"}
                                <Send size={16} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};