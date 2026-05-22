import { Mail, Phone, Linkedin, Instagram, Twitter, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";

export const ContactSection = () => {
    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const formRef = useRef();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            await emailjs.sendForm(
                "service_kzxptv7",      // 🔁 replace this
                "template_3dr748u",     // 🔁 replace this
                formRef.current,
                "ep-QGs2PxgvGuFD42"       // 🔁 replace this
            );

            toast({
                title: "Message sent!",
                description: "Thanks for reaching out — I'll get back to you within 24 hours.",
            });
            formRef.current.reset();
        } catch (error) {
            toast({
                title: "Something went wrong.",
                description: "Please try emailing me directly at shresthraj12004@gmail.com",
                variant: "destructive",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-24 px-4 relative bg-secondary/30">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                    Let's <span className="text-primary"> Connect</span>
                </h2>
                <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                    Open to internships, freelance projects, and full-time opportunities. 
                    Whether you have a project in mind or just want to talk tech — I'm always up for it.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="flex flex-col h-full">
                        <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
                        <div className="space-y-6 mt-12">
                            <div className="flex items-start space-x-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Mail className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h4 className="font-medium">Email</h4>
                                    <a
                                        href="mailto:shresthraj12004@gmail.com"
                                        className="text-muted-foreground hover:text-primary transition-colors"
                                    >
                                        shresthraj12004@gmail.com
                                    </a>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Phone className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h4 className="font-medium">Phone</h4>
                                    <a
                                        href="tel:+918340784264"
                                        className="text-muted-foreground hover:text-primary transition-colors"
                                    >
                                        +91 8340784264
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="mt-16 space-y-4">
    <h3 className="text-2xl font-semibold mb-6">Connect With Me</h3>
    <div className="flex items-start space-x-4">
        <div className="p-3 rounded-full bg-primary/10">
            <Linkedin className="h-6 w-6 text-primary" />
        </div>
        <div>
            <h4 className="font-medium">LinkedIn</h4>
            <a href="https://www.linkedin.com/in/shresthraj13/" target="_blank" rel="noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors">
                linkedin.com/in/shresthraj13
            </a>
        </div>
    </div>
    <div className="flex items-start space-x-4">
        <div className="p-3 rounded-full bg-primary/10">
            <Instagram className="h-6 w-6 text-primary" />
        </div>
        <div>
            <h4 className="font-medium">Instagram</h4>
            <a href="YOUR_INSTAGRAM_URL" target="_blank" rel="noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors">
                the_shresthraj_13
            </a>
        </div>
    </div>
    <div className="flex items-start space-x-4">
        <div className="p-3 rounded-full bg-primary/10">
            <Twitter className="h-6 w-6 text-primary" />
        </div>
        <div>
            <h4 className="font-medium">X</h4>
            <a href="YOUR_TWITTER_URL" target="_blank" rel="noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors">
                shresth_013
            </a>
        </div>
    </div>
</div>
                    </div>

                    <div className="bg-card p-8 rounded-lg shadow-xs">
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