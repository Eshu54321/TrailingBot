"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
    {
        question: "Do I need coding skills to use TrailingBot?",
        answer: "Absolutely not. Our platform is designed for everyone. You can use pre-configured strategies or build your own using our visual drag-and-drop editor."
    },
    {
        question: "Is my capital safe?",
        answer: "Yes. TrailingBot uses API keys to execute trades, meaning your funds remain in your exchange account (Binance, Coinbase, etc.). We do not have withdrawal permissions."
    },
    {
        question: "Which exchanges do you support?",
        answer: "We support all major exchanges including Binance, Coinbase Pro, Kraken, KuCoin, Bybit, and OKX."
    },
    {
        question: "Can I try it for free?",
        answer: "Yes! We offer a 14-day free trial on our Starter plan so you can test the platform and see the results for yourself."
    },
    {
        question: "What happens if the internet goes down?",
        answer: "Your bots run on our secure cloud servers 24/7. Even if your computer is off or you lose internet connection, your trading strategies continue to execute without interruption."
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="py-24 bg-gray-50/50">
            <div className="container max-w-3xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900">Frequently Asked Questions</h2>
                    <p className="text-gray-600">Everything you need to know about the product and billing.</p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className={`bg-white rounded-xl overflow-hidden transition-all duration-300 border ${openIndex === index ? 'border-blue-200 shadow-md ring-1 ring-blue-100' : 'border-gray-200 shadow-sm'}`}
                        >
                            <button
                                onClick={() => setOpenIndex(index === openIndex ? null : index)}
                                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                            >
                                <span className={`font-semibold text-lg ${openIndex === index ? 'text-blue-600' : 'text-gray-900'}`}>{faq.question}</span>
                                {openIndex === index ? (
                                    <Minus className="w-5 h-5 text-blue-600 flex-shrink-0" />
                                ) : (
                                    <Plus className="w-5 h-5 text-gray-400 flex-shrink-0" />
                                )}
                            </button>

                            <div
                                className={`overflow-hidden transition-all duration-300 ease-in-out px-6 ${openIndex === index ? 'max-h-48 pb-6 opacity-100' : 'max-h-0 opacity-0'
                                    }`}
                            >
                                <p className="text-gray-600 leading-relaxed">
                                    {faq.answer}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
