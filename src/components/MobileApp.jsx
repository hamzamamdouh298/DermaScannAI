import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap } from 'lucide-react';

const MobileApp = () => {
    const figmaLink = "https://www.figma.com/proto/wVyw2vrMJZDty0qvPyRiSZ/DERMA?node-id=0-1&t=FHSzjOjw0y1ZD8BQ-1";

    return (
        <section id="mobile-app" className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 relative flex justify-center lg:justify-end"
                    >
                        {/* Phone Mockup */}
                        <div className="relative border-[14px] border-slate-900 rounded-[3rem] h-[600px] w-[300px] bg-slate-800 shadow-2xl overflow-hidden z-20">
                            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-6 w-32 bg-slate-900 rounded-b-xl z-30"></div>
                            {/* App Screen Image */}
                            <div className="h-full w-full bg-slate-50 relative">
                                <img
                                    src={`${import.meta.env.BASE_URL}app-screen.png`}
                                    alt="DermaScanAI App Screen"
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                            </div>
                        </div>
                        {/* Decorative blob behind phone */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-full blur-3xl -z-10" />
                    </motion.div>

                    <div className="flex-1">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                            Powerful Dermatology AI <br />
                            <span className="text-primary">Right in Your Pocket</span>
                        </h2>
                        <p className="text-lg text-slate-600 mb-8">
                            Experience the power of advanced medical screening algorithms on your smartphone. Our app brings clinical-grade analysis to verified users.
                        </p>

                        <div className="space-y-8">
                            <div className="flex gap-4">
                                <div className="flex-shrink-0">
                                    <div className="w-12 h-12 rounded-xl bg-sky-100 flex items-center justify-center text-primary">
                                        <Zap className="w-6 h-6" />
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-slate-900">Instant Analysis</h4>
                                    <p className="text-slate-600 mt-2">
                                        Get immediate insights about skin lesions directly on your smartphone. The smart algorithm processes images in seconds to provide rapid feedback.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-shrink-0">
                                    <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center text-teal-600">
                                        <Shield className="w-6 h-6" />
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-slate-900">Data Privacy</h4>
                                    <p className="text-slate-600 mt-2">
                                        Your images never leave your phone. All processing is local, guaranteeing your medical data remains 100% private.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-10 flex gap-4">
                            {/* Mock App Store Buttons */}
                            <a
                                href={figmaLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition transform hover:scale-105"
                            >
                                <div className="text-left">
                                    <p className="text-[10px] uppercase">Download on the</p>
                                    <p className="text-base font-bold leading-none">App Store</p>
                                </div>
                            </a>
                            <a
                                href={figmaLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition transform hover:scale-105"
                            >
                                <div className="text-left">
                                    <p className="text-[10px] uppercase">Get it on</p>
                                    <p className="text-base font-bold leading-none">Google Play</p>
                                </div>
                            </a>
                        </div>
                        <p className="mt-4 text-xs text-slate-400">
                            *Currently available for closed beta testing.
                        </p>

                    </div>

                </div>
            </div>
        </section>
    );
};

export default MobileApp;
