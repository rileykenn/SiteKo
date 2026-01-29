import Link from "next/link";
import { Github, Twitter, Linkedin, Instagram } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-slate-50 border-t border-slate-100 py-12">
            <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-2">
                    <span className="text-xl font-bold tracking-tighter text-slate-900">
                        Siteko
                    </span>
                    <span className="text-sm text-slate-500">
                        © {new Date().getFullYear()} Siteko Agency. All rights reserved.
                    </span>
                </div>

                <div className="flex items-center gap-6 text-slate-400">
                    <Link href="#" className="hover:text-aurora-purple transition-colors"><Twitter size={20} /></Link>
                    <Link href="#" className="hover:text-aurora-pink transition-colors"><Instagram size={20} /></Link>
                    <Link href="#" className="hover:text-aurora-blue transition-colors"><Linkedin size={20} /></Link>
                </div>
            </div>
        </footer>
    );
}
