import React from 'react';
import { motion } from 'framer-motion';

const StatBar = ({ label, percentage, color }) => (
    <div className="mb-6">
        <div className="flex justify-between mb-2">
            <span className="font-semibold text-slate-700">{label}</span>
            <span className="text-slate-900 font-bold">{percentage}%</span>
        </div>
        <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
            <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${percentage}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className={`h-full rounded-full ${color}`}
            />
        </div>
    </div>
);

const Research = () => {
    return (
        <section id="research" className="py-24 bg-slate-50 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-100 skew-x-12 transform translate-x-20 z-0" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    <div>
                        <span className="text-primary font-semibold tracking-wide uppercase text-sm">Research & Development</span>
                        <h2 className="mt-2 text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                            Optimized for Medical Sensitivity
                        </h2>
                        <p className="text-lg text-slate-600 mb-6">
                            In medical screening, missing a positive case (false negative) is critical. Our model prioritizes <strong>sensitivity</strong> to ensure potential risks are flagged for professional review.
                        </p>

                        <ul className="space-y-4 mb-8">
                            {[
                                "Fine-tuned Convolutional Neural Networks (ResNet/EfficientNet)",
                                "Transfer Learning on 10,000+ Dermoscopic Images",
                                "Advanced Data Augmentation to prevent overfitting",
                                "Hyperparameter tuning guided by 2018-2025 literature"
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <div className="mt-1.5 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                                    <span className="text-slate-700">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
                        <h3 className="text-xl font-bold text-slate-900 mb-8">Performance Metrics (Validation Set)</h3>
                        <StatBar label="Sensitivity (Recall)" percentage={94} color="bg-rose-500" />
                        <StatBar label="Specificity" percentage={89} color="bg-secondary" />
                        <StatBar label="Overall Accuracy" percentage={92} color="bg-primary" />
                        <StatBar label="AUC-ROC Score" percentage={96} color="bg-indigo-500" />

                        <div className="mt-8 pt-6 border-t border-slate-100 text-sm text-slate-500 italic">
                            * Metrics are based on held-out test datasets and may vary in real-world uncontrolled environments.
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Research;
