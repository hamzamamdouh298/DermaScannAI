import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, HeartPulse, Globe, Microscope } from 'lucide-react';

const Impact = () => {
    return (
        <section id="impact" className="py-24 bg-slate-900 text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-900 via-slate-900 to-slate-900"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-8">Future Impact & Vision</h2>
                <p className="max-w-3xl mx-auto text-slate-300 text-lg mb-16">
                    We believe in a future where advanced medical screening is accessible to everyone, everywhere. Here is where we are heading.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                    <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700 backdrop-blur-sm hover:bg-slate-800 transition-colors">
                        <HeartPulse className="w-10 h-10 text-rose-400 mb-6 mx-auto" />
                        <h3 className="text-xl font-bold mb-4">Early Detection Saves Lives</h3>
                        <p className="text-slate-400">
                            Melanoma survival rates exceed 99% when detected early. Our goal is to lower the barrier to that first critical check.
                        </p>
                    </div>
                    <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700 backdrop-blur-sm hover:bg-slate-800 transition-colors">
                        <Globe className="w-10 h-10 text-sky-400 mb-6 mx-auto" />
                        <h3 className="text-xl font-bold mb-4">Remote Acessibility</h3>
                        <p className="text-slate-400">
                            Providing specialist-level screening capabilities to rural and underserved areas where dermatologists are scarce.
                        </p>
                    </div>
                    <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700 backdrop-blur-sm hover:bg-slate-800 transition-colors">
                        <Microscope className="w-10 h-10 text-teal-400 mb-6 mx-auto" />
                        <h3 className="text-xl font-bold mb-4">Clinical Trials</h3>
                        <p className="text-slate-400">
                            Moving towards formal clinical settings to validate efficacy as a triage tool for general practitioners.
                        </p>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="bg-gradient-to-r from-primary to-secondary p-1 rounded-2xl max-w-4xl mx-auto"
                >
                    <div className="bg-slate-900 rounded-xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="text-left">
                            <h3 className="text-2xl font-bold mb-2">Interested in our Research?</h3>
                            <p className="text-slate-300">
                                Read our full whitepaper on the architecture and validation methodologies used in this project.
                            </p>
                        </div>
                        <a
                            href="https://drive.google.com/file/d/1TXWPs9tDbACgu-LdwX3zVj5WMEqR2ob9/view?usp=sharing"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-shrink-0 bg-white text-slate-900 px-8 py-3 rounded-full font-bold hover:bg-slate-100 transition flex items-center gap-2"
                        >
                            Read Whitepaper <ArrowRight className="w-4 h-4" />
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Impact;
