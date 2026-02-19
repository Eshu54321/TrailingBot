"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Mail, MapPin, Phone, Send } from "lucide-react";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (res.ok) {
                alert("Thanks for contacting us! We'll be in touch shortly.");
                setFormData({ name: "", email: "", message: "" });
            } else {
                alert(data.error || "Something went wrong. Please try again.");
            }
        } catch (error) {
            console.error("Submission error:", error);
            alert("Failed to send message. Please try again later.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-24 relative overflow-hidden bg-gray-50">
            {/* Background Gradients */}
            <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

            <div className="container">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900">Get in <span className="text-blue-600">Touch</span></h2>
                            <p className="text-gray-600 text-lg leading-relaxed">
                                Have questions about TrailingBot? Our team is here to help you get started with automated trading.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 flex-shrink-0 mt-1">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-sm text-gray-500 mb-1">Email Us</div>
                                    <div className="text-base font-medium text-gray-900 break-all">support@trailingbot.com</div>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                                <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 flex-shrink-0 mt-1">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-sm text-gray-500 mb-1">UK Office</div>
                                    <div className="text-base font-medium text-gray-900 mb-1">71-75 Shelton Street, Covent Garden, London, United Kingdom, WC2H 9JQ</div>
                                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                                        <Phone className="w-4 h-4" /> +44 7587 806686
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                                <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-600 flex-shrink-0 mt-1">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-sm text-gray-500 mb-1">Georgia Office</div>
                                    <div className="text-base font-medium text-gray-900 mb-1">116, Akaki Tsereteli Akaki, Georgia</div>
                                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                                        <Phone className="w-4 h-4" /> +995 510 002 895
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-8 rounded-2xl relative shadow-lg border border-gray-100">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium text-gray-700">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-gray-400"
                                        placeholder="John Doe"
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-gray-700">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-gray-400"
                                        placeholder="john@example.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-gray-700">Message</label>
                                <textarea
                                    id="message"
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all h-32 resize-none placeholder:text-gray-400"
                                    placeholder="How can we help you?"
                                    required
                                ></textarea>
                            </div>

                            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20" size="lg" isLoading={isSubmitting}>
                                Send Message <Send className="ml-2 w-4 h-4" />
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
