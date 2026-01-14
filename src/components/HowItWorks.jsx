import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Layers, Cpu, Smartphone, FileText } from 'lucide-react';

const Step = ({ number, title, description, icon: Icon, isLast }) => (
    <div className="relative flex flex-col items-center flex-1">
        <div className="w-full flex items-center justify-center mb-6 relative">
            <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: number * 0.2 }}
                className="w-16 h-16 rounded-full bg-white border-2 border-primary text-primary flex items-center justify-center z-10 shadow-lg"
            >
                <Icon className="w-8 h-8" />
            </motion.div>
            {!isLast && (
                <div className="absolute top-1/2 left-1/2 w-full h-1 bg-slate-200 -z-0 transform -translate-y-1/2" />
            )}
        </div>
        <div className="text-center px-2">
            <h4 className="text-lg font-bold text-slate-800 mb-2">{title}</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">{description}</p>
        </div>
    </div>
);

const HowItWorks = () => {
    const steps = [
        {
            icon: Camera,
            title: "Image Capture",
            description: "User captures a clear lesion image via mobile camera."
        },
        {
            icon: Layers,
            title: "Preprocessing",
            description: "Image augmentation, resizing, and normalization."
        },
        {
            icon: Cpu,
            title: "CNN Model",
            description: "Deep learning analysis using transfer learning."
        },
        {
            icon: Smartphone,
            title: "Inference",
            description: "Lightweight, on-device processing for privacy."
        },
        {
            icon: FileText,
            title: "Risk Score",
            description: "Immediate feedback with recommended next steps."
        }
    ];

    return (
        <section id="workflow" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">How It Works</h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        A seamless pipeline from image capture to actionable insight, powered by advanced machine learning.
                    </p>
                </div>

                {/* Desktop View */}
                <div className="hidden md:flex justify-between items-start gap-4">
                    {steps.map((step, index) => (
                        <Step
                            key={index}
                            number={index + 1}
                            {...step}
                            isLast={index === steps.length - 1}
                        />
                    ))}
                </div>

                {/* Mobile View */}
                <div className="md:hidden space-y-12">
                    {steps.map((step, index) => (
                        <div key={index} className="flex flex-col items-center">
                            <div className="w-16 h-16 rounded-full bg-white border-2 border-primary text-primary flex items-center justify-center shadow-lg mb-4">
                                <step.icon className="w-8 h-8" />
                            </div>
                            <h4 className="text-xl font-bold text-slate-800 mb-2">{step.title}</h4>
                            <p className="text-center text-slate-600">{step.description}</p>
                            {index !== steps.length - 1 && (
                                <div className="h-8 w-0.5 bg-slate-200 my-4" />
                            )}
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default HowItWorks;
