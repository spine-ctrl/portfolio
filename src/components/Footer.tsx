import { Github, Linkedin, Mail } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
    return (
        <div className="mt-16 md:mt-24 pt-6 mb-18 md:pt-8 border-t-2 border-background-card">
            <div className="flex flex-col md:flex-row justify-between items-center text-sm leading-2 gap-4">
                <div>Saksham Singh · ©2026</div>
                <div className="flex items-center gap-4">
                    <a
                        href="https://github.com/spine-ctrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-white transition-colors"
                        aria-label="GitHub"
                    >
                        <Github className="w-4 h-4" />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/saksham-singh-73b79043b/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-white transition-colors"
                        aria-label="LinkedIn"
                    >
                        <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                        href="https://x.com/spIne6969"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-white transition-colors"
                        aria-label="X"
                    >
                        <FaXTwitter className="w-4 h-4" />
                    </a>
                    <a
                        href="mailto:singhsakshamctrl@gmail.com"
                        className="text-gray-400 hover:text-white transition-colors"
                        aria-label="Email"
                    >
                        <Mail className="w-4 h-4" />
                    </a>
                </div>
            </div>
        </div>
    );
}
