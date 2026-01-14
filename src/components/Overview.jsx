import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Database, Shield, BrainCircuit } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
    >
        <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
            <Icon className="w-6 h-6 text-primary" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
        <p className="text-slate-600 leading-relaxed">{description}</p>
    </motion.div>
);

const Overview = () => {
    const features = [
        {
            icon: Eye,
            title: "Visual Analysis",
            description: "Utilizes advanced computer vision to analyze dermoscopic features of skin lesions with high precision.",
            delay: 0.1
        },
        {
            icon: Database,
            title: "Extensive Datasets",
            description: "Trained on thousands of validated images from the International Skin Imaging Collaboration (ISIC) and research archives (2018-2025).",
            delay: 0.2
        },
        {
            icon: BrainCircuit,
            title: "Deep Learning",
            description: "Leverages Convolutional Neural Networks (CNNs) optimized for pattern recognition in medical imagery.",
            delay: 0.3
        },
        {
            icon: Shield,
            title: "Privacy First",
            description: "Designed for on-device processing to ensure sensitive user health data remains private and secure.",
            delay: 0.4
        }
    ];

    return (
        <section id="overview" className="py-24 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-primary font-semibold tracking-wide uppercase text-sm"
                    >
                        Project Overview
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="mt-2 text-3xl md:text-4xl font-bold text-slate-900"
                    >
                        Bridging AI and Dermatology
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mt-4 text-lg text-slate-600"
                    >
                        Our system provides an accessible, first-step screening tool to help identify potential melanoma risks early, supporting both patients and general practitioners.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <FeatureCard key={index} {...feature} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Overview;
