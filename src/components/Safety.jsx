import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ShieldCheck, Search, Users } from 'lucide-react';

const SafetyCard = ({ icon: Icon, title, description }) => (
    <div className="flex gap-4 p-6 bg-slate-50 rounded-xl border border-slate-100">
        <div className="flex-shrink-0">
            <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-700 shadow-sm">
                <Icon className="w-5 h-5" />
            </div>
        </div>
        <div>
            <h4 className="text-lg font-bold text-slate-900 mb-2">{title}</h4>
            <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
        </div>
    </div>
);

const Safety = () => {
    return (
        <section id="safety" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-16">

                    <div className="lg:w-1/2">
                        <span className="text-rose-500 font-semibold tracking-wide uppercase text-sm">Responsibility & Ethics</span>
                        <h2 className="mt-2 text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                            Safety First, Diagnosis Second
                        </h2>
                        <p className="text-lg text-slate-600 mb-8">
                            We are committed to building responsible AI. While our model shows promising results, it is designed to aid—not replace—professional medical advice.
                        </p>

                        <div className="bg-rose-50 border-l-4 border-rose-500 p-6 rounded-r-lg mb-8">
                            <div className="flex items-start gap-4">
                                <AlertCircle className="w-6 h-6 text-rose-600 flex-shrink-0 mt-1" />
                                <div>
                                    <h4 className="text-rose-800 font-bold mb-1">Important Disclaimer</h4>
                                    <p className="text-rose-700 text-sm">
                                        This application is a <strong>screening support tool</strong> and <strong>not a medical diagnostic system</strong>. All high-risk indications should be immediately followed up with a clinical examination by a certified dermatologist.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <p className="text-slate-500 text-sm italic">
                            * Our model is continuously monitored for bias across different skin tones and demographics to ensure equitable performance.
                        </p>
                    </div>

                    <div className="lg:w-1/2 grid grid-cols-1 gap-6">
                        <SafetyCard
                            icon={ShieldCheck}
                            title="Rigorous Validation"
                            description="Our system performs validation on a strictly held-out test set, ensuring that performance metrics reflect real-world generalization potential, not just memorization."
                        />
                        <SafetyCard
                            icon={Search}
                            title="Prospective Testing"
                            description="We are moving beyond retrospective datasets to prospective image testing in controlled environments to verify system robustness."
                        />
                        <SafetyCard
                            icon={Users}
                            title="Bias Mitigation"
                            description="Active efforts are made to balance the training data across various skin types (Fitzpatrick scale) to reduce algorithmic bias."
                        />
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Safety;
