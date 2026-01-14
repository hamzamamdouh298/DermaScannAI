import React from 'react';
import { ShieldCheck, Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 text-white mb-4">
                            <ShieldCheck className="h-6 w-6 text-primary" />
                            <span className="font-bold text-lg">Derma ScannAI</span>
                        </div>
                        <p className="text-sm leading-relaxed mb-6">
                            Advancing dermatology screening through explainable artificial intelligence and accessible mobile technology.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="text-slate-400 hover:text-white transition"><Github className="w-5 h-5" /></a>
                            <a href="#" className="text-slate-400 hover:text-white transition"><Linkedin className="w-5 h-5" /></a>
                            <a href="#" className="text-slate-400 hover:text-white transition"><Mail className="w-5 h-5" /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-4">Project</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#overview" className="hover:text-primary transition">Overview</a></li>
                            <li><a href="#technology" className="hover:text-primary transition">Technology</a></li>
                            <li><a href="#research" className="hover:text-primary transition">Research</a></li>
                            <li><a href="#safety" className="hover:text-primary transition">Safety Protocol</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-4">Resources</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-primary transition">Documentation</a></li>
                            <li><a href="#" className="hover:text-primary transition">Dataset Info (ISIC)</a></li>
                            <li><a href="#" className="hover:text-primary transition">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-primary transition">Terms of Use</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-4">Legal</h4>
                        <p className="text-xs leading-relaxed text-slate-500">
                            This software is for research and educational purposes only. It is not an FDA-cleared medical device. Users should always consult a certified medical professional for diagnosis.
                        </p>
                    </div>

                </div>

                <div className="pt-8 border-t border-slate-900 text-center text-xs text-slate-600 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p>&copy; {currentYear} DermAI Project. All rights reserved.</p>
                    <p>Designed for academic presentation.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
