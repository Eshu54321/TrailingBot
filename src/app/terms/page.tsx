import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
    title: "Terms and Conditions | TrailingBot",
    description: "Read our terms and conditions regarding the use of TrailingBot's automated trading services.",
};

export default function Terms() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar />

            <section className="pt-32 pb-16 bg-slate-50 border-b border-slate-200">
                <div className="container text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Terms and <span className="text-blue-600">Conditions</span></h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Please read these terms carefully before using our services. Last updated: {new Date().getFullYear()}
                    </p>
                </div>
            </section>

            <section className="py-24 bg-white">
                <div className="container max-w-4xl mx-auto space-y-12">

                    <div className="prose prose-lg prose-slate max-w-none">

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">1. Introduction</h3>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            Welcome to Trailing Bot. These Terms and Conditions govern the relationship between you (“User,” “Client,” “you”) and Trailing Bot (“we,” “us,” “our”) concerning your use of our automated trading services, algorithmic trading strategies, and related services on our website and platform. By accessing or using our services, you agree to abide by these Terms and Conditions in full.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">2. Scope of this Agreement</h3>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            This Agreement outlines the rights, obligations, and restrictions related to your use of Trailing Bot’s services. It applies to all users, whether accessing the website as a visitor or using our services as a registered client.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">3. Parties to the Agreement</h3>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            This Agreement is between you (the User) and Trailing Bot, a company offering managed automated trading solutions, algorithmic trading strategies, and additional market insights. Please carefully read these Terms and Conditions before engaging with our services.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">4. Our Activities</h3>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            Trailing Bot provides algorithmic trading services designed to automate and optimize trading activities on behalf of clients. We do not offer individualized investment advice, and our services are not a substitute for professional financial planning or investment advice.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">5. Services Offered</h3>
                        <p className="text-slate-600 leading-relaxed mb-4">
                            Trailing Bot offers various automated trading solutions and algorithmic strategies for users seeking portfolio management without active involvement. Services may include but are not limited to:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-slate-600 mb-8">
                            <li>Copy-trading services that replicate algorithmic trades in client accounts.</li>
                            <li>Automated trading strategies based on predefined parameters.</li>
                            <li>Market insights and performance tracking. All services are impersonal and are applied uniformly across users’ accounts.</li>
                        </ul>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">6. Account Registration and Eligibility</h3>
                        <p className="text-slate-600 leading-relaxed mb-4">
                            To use Trailing Bot’s services, you must create an account and comply with these conditions:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-slate-600 mb-8">
                            <li>You must be at least 18 years old or meet the legal age in your jurisdiction.</li>
                            <li>You are responsible for providing accurate information and promptly updating it as necessary.</li>
                            <li>You agree to be financially responsible for all activity on your account.</li>
                        </ul>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">7. Account Creation and Security</h3>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            Upon account creation, you are responsible for safeguarding your credentials and ensuring your account’s security. If you suspect unauthorized access or misuse of your account, notify us immediately. Trailing Bot will not be liable for any losses arising from unauthorized access due to your failure to maintain account security.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">8. User Responsibilities</h3>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            Users agree to use Trailing Bot’s services in compliance with all applicable laws, regulations, and these Terms. You are responsible for maintaining the confidentiality of your account and financial information and ensuring that you understand the risk associated with algorithmic trading.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">9. Performance Fees</h3>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            Trailing Bot may charge performance fees for services based on your account’s trading performance. These fees are calculated and applied as specified in our fee structure, which is available on the website. By using Trailing Bot, you agree to the fee schedule and authorize us to deduct applicable fees from your account.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">10. Risk Disclosure</h3>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            Automated trading and algorithmic strategies carry significant risks, including potential loss of invested funds. Past performance is not indicative of future results, and Trailing Bot does not guarantee specific outcomes. Please refer to our detailed Risk Disclaimer on the website for more information.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">11. Termination of Services</h3>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            Trailing Bot reserves the right to terminate or suspend any user’s access to our services, with or without notice, for any violation of these Terms or if required by law. You may also terminate your use of our services by notifying us in writing.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">12. Intellectual Property</h3>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            All content, algorithms, and services offered by Trailing Bot are proprietary. Users are granted limited access solely for personal use. Copying, reproducing, or redistributing our intellectual property without prior written permission is prohibited.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">13. Prohibited Activities</h3>
                        <p className="text-slate-600 leading-relaxed mb-4">
                            Users agree not to engage in any of the following activities while using Trailing Bot’s services:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-slate-600 mb-8">
                            <li>Using our services for any illegal or unauthorized purpose.</li>
                            <li>Attempting to disrupt or interfere with the functionality of our services.</li>
                            <li>Reverse-engineering or tampering with our algorithms or software. Any violation of this section may lead to termination of services and legal action.</li>
                        </ul>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">14. Limitation of Liability</h3>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            Trailing Bot, its employees, affiliates, and agents are not liable for any direct, indirect, incidental, or consequential damages resulting from the use or inability to use our services, even if we have been advised of the potential for such damages.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">15. Referral Program</h3>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            Trailing Bot may offer a referral program in which users can refer others to our services in exchange for benefits. The details, terms, and eligibility of the referral program will be specified on our website, and we reserve the right to modify or terminate this program at any time.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">16. Amendments</h3>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            Trailing Bot reserves the right to amend or modify these Terms and Conditions at any time. We will notify you of material changes by posting the updated Terms on our website. Your continued use of our services following such updates constitutes acceptance of the new Terms.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">17. Hours of Support Services</h3>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            Trailing Bot offers customer support during designated hours, as indicated on our website. Support inquiries outside these hours will be addressed as soon as possible during business hours.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">18. How to Make a Complaint</h3>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            If you have a complaint regarding Trailing Bot’s services, please contact us using the contact information provided on our website. We are committed to addressing and resolving any legitimate complaints within a reasonable timeframe.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">19. Communication</h3>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            By using Trailing Bot’s services, you consent to receive communications related to your account, including service updates, performance reports, and marketing messages. You can opt out of marketing communications at any time.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">20. Force Majeure</h3>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            Trailing Bot is not liable for any failure or delay in the performance of its obligations resulting from causes beyond its reasonable control, including but not limited to natural disasters, power outages, technical failures, or regulatory changes.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-4">21. Governing Law</h3>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            These Terms and Conditions are governed by and construed in accordance with the laws of the jurisdiction in which Trailing Bot operates. Any disputes arising from these Terms will be subject to the exclusive jurisdiction of the appropriate courts in that jurisdiction.
                        </p>

                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
