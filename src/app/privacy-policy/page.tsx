import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
    title: "Privacy Policy | TrailingBot",
    description: "Read our Privacy Policy to understand how TrailingBot collects, uses, and protects your personal information.",
};

export default function PrivacyPolicy() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar />

            <section className="pt-32 pb-16 bg-slate-50 border-b border-slate-200">
                <div className="container text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Privacy <span className="text-blue-600">Policy</span></h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Effective Date: 11/11/2024
                    </p>
                </div>
            </section>

            <section className="py-24 bg-white">
                <div className="container max-w-4xl mx-auto space-y-12">

                    <div className="prose prose-lg prose-slate max-w-none">

                        <p className="text-slate-600 leading-relaxed mb-8">
                            At Trailing Bot, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy outlines the types of personal data we collect, how it is used, shared, and how you can manage your privacy rights. This policy applies to users of our website [www.Trailing Bot.com] and our services, including algorithmic trading and copy trading platforms ("Sites" or "Services"). If you have any questions or concerns about this Privacy Policy or how we handle your personal information, please contact us using the details provided at the bottom of this document.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">1. Who We Are</h3>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            Trailing Bot offers automated trading solutions, including algorithmic strategies and copy trading services. Our platform is designed to help users participate in managed trading without direct involvement in the day-to-day trading activities. We are headquartered in [Insert Location], and our services are available globally.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">2. Information We Collect</h3>
                        <p className="text-slate-600 leading-relaxed mb-4">
                            We collect personal information in the following ways:
                        </p>

                        <h4 className="text-xl font-bold text-slate-900 mb-2">a. Information You Provide Voluntarily</h4>
                        <ul className="list-disc pl-6 space-y-2 text-slate-600 mb-6">
                            <li><strong>Account Creation:</strong> When you register on our platform, we collect personal information such as your name, email address, phone number, postal address, and any other information required to set up and manage your account.</li>
                            <li><strong>Transactions and Services:</strong> Information related to trades, subscriptions, and other services you request or perform on our platform.</li>
                            <li><strong>Customer Support:</strong> If you contact us for customer service, we may collect correspondence details such as emails, tickets, and other communication related to issues you report.</li>
                            <li><strong>Surveys and Feedback:</strong> If you participate in surveys or provide feedback on our services, we may collect responses you provide.</li>
                        </ul>

                        <h4 className="text-xl font-bold text-slate-900 mb-2">b. Information We Collect Automatically</h4>
                        <p className="text-slate-600 leading-relaxed mb-4">
                            We automatically collect information through our website and platform usage:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-slate-600 mb-6">
                            <li><strong>Usage Data:</strong> Information about your interactions with our platform, including traffic data, access times, and other behavioral data.</li>
                            <li><strong>Device Information:</strong> We may collect details about your device, browser type, IP address, operating system, device settings, and other technical data.</li>
                            <li><strong>Cookies and Tracking Technologies:</strong> We use cookies and similar technologies to enhance your experience and gather analytics. For more details, please see our Cookie Policy.</li>
                        </ul>

                        <h4 className="text-xl font-bold text-slate-900 mb-2">c. Information from Third Parties</h4>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            In certain cases, we may obtain personal data from third-party services, including payment processors, brokers, and other partners necessary for facilitating the Services we offer.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">3. How We Use Your Information</h3>
                        <p className="text-slate-600 leading-relaxed mb-4">
                            We use the personal data we collect for the following purposes:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-slate-600 mb-8">
                            <li><strong>To provide our services:</strong> This includes processing transactions, providing trading signals, enabling copy trading, and delivering customer support.</li>
                            <li><strong>Account management:</strong> To manage your account and keep you informed of any updates or changes to the Services.</li>
                            <li><strong>Improvement and personalization:</strong> To enhance the user experience and provide tailored content, including personalized trading strategies.</li>
                            <li><strong>Marketing communications:</strong> We may use your information to send you updates, promotions, and offers related to our Services, unless you have opted out of marketing communications.</li>
                            <li><strong>Security and compliance:</strong> To ensure the security of our platform and comply with legal and regulatory requirements.</li>
                        </ul>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">4. How We Share Your Information</h3>
                        <p className="text-slate-600 leading-relaxed mb-4">
                            We do not share your personal data with third parties for their own marketing purposes. However, we may share your data in the following circumstances:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-slate-600 mb-8">
                            <li><strong>Service Providers:</strong> We may share data with third-party vendors who help us operate our platform, such as payment processors, cloud storage providers, and customer support services.</li>
                            <li><strong>Legal and Regulatory Compliance:</strong> We may disclose your personal data to comply with applicable laws, respond to legal requests, or protect our rights and property.</li>
                            <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets, your personal information may be transferred as part of the transaction.</li>
                        </ul>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">5. Cookies and Tracking Technologies</h3>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            We use cookies and similar technologies to collect data automatically when you use our platform. These technologies help us enhance your experience, analyze usage patterns, and personalize content. You can manage your cookie preferences through your browser settings, though disabling cookies may limit some features of our platform.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">6. Data Security</h3>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            We take reasonable measures to secure your personal information from unauthorized access or disclosure. This includes using encryption, secure servers, and access control protocols. However, no method of data transmission over the internet is completely secure, and we cannot guarantee the absolute security of your data.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">7. International Data Transfers</h3>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            Your personal information may be transferred to and stored in locations outside your country of residence, including to servers in [country] or third-party service providers. We take appropriate safeguards to ensure that your personal data remains protected in accordance with this Privacy Policy.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">8. Your Data Protection Rights</h3>
                        <p className="text-slate-600 leading-relaxed mb-4">
                            You have the following rights regarding your personal information:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-slate-600 mb-4">
                            <li><strong>Access:</strong> You can request a copy of the personal information we hold about you.</li>
                            <li><strong>Correction:</strong> You can request corrections to any inaccuracies in the data we hold.</li>
                            <li><strong>Deletion:</strong> You can request that we delete your personal information, subject to certain exceptions (such as legal obligations).</li>
                            <li><strong>Objection:</strong> You can object to the processing of your personal data, particularly for direct marketing purposes.</li>
                            <li><strong>Data Portability:</strong> You can request that we provide your data in a structured, commonly used format for transfer to another provider.</li>
                            <li><strong>Withdraw Consent:</strong> If you have provided consent for specific data processing activities, you may withdraw that consent at any time.</li>
                        </ul>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            To exercise these rights, please contact us using the contact details at the bottom of this policy.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">9. Data Retention</h3>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            We retain personal data only for as long as necessary to fulfill the purposes outlined in this Privacy Policy or as required by law. When we no longer need to retain your information, we will delete it or anonymize it.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">10. Minors</h3>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            Our services are not intended for individuals under the age of 18. We do not knowingly collect personal information from minors. If we become aware that we have inadvertently collected information from a minor, we will take steps to delete such data.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">11. Changes to This Privacy Policy</h3>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated "Effective Date." We encourage you to review this Privacy Policy periodically to stay informed about how we protect your information.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">12. Contact Us</h3>
                        <p className="text-slate-600 leading-relaxed mb-4">
                            If you have any questions about this Privacy Policy or wish to exercise your privacy rights, please contact us at:
                        </p>
                        <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
                            <p className="text-slate-900 font-medium mb-2">Email: <a href="mailto:support@trailingbot.com" className="text-blue-600 hover:underline">support@trailingbot.com</a></p>
                            <p className="text-slate-900 font-medium">Phone: <a href="tel:+919637300324" className="text-blue-600 hover:underline">+91 9637300324</a></p>
                        </div>

                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
