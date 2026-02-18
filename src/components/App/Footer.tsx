import { Link } from "react-router-dom";
import { Github, Linkedin, Instagram, Youtube } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-linear-to-r 
                       from-white via-green-200/60 to-white 
                       dark:from-transparent dark:via-transparent dark:to-transparent 
                       transition-colors duration-300 bg-[#030303] dark:border-t border-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-16">

        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">


          <div className="md:col-span-1 flex items-start">
            <Link to="/">
              <img
                src="https://ai-resume-builder-sai.vercel.app/logo.svg"
                alt="logo"
                className="h-12 w-auto"
              />
            </Link>
          </div>

          <div className="md:col-span-3 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm text-gray-600 dark:text-gray-300">
            <div>
              <p className="text-gray-900 dark:text-white font-semibold mb-3">Product</p>
              <ul className="space-y-2">
                <li><Link to="/" className="hover:text-green-600 dark:hover:text-green-400 transition">Home</Link></li>
                <li><Link to="/" className="hover:text-green-600 dark:hover:text-green-400 transition">Features</Link></li>
                <li><Link to="/" className="hover:text-green-600 dark:hover:text-green-400 transition">Pricing</Link></li>
              </ul>
            </div>

            <div>
              <p className="text-gray-900 dark:text-white font-semibold mb-3">Resources</p>
              <ul className="space-y-2">
                <li><Link to="/" className="hover:text-green-600 dark:hover:text-green-400 transition">Blog</Link></li>
                <li><Link to="/" className="hover:text-green-600 dark:hover:text-green-400 transition">Support</Link></li>
                <li><Link to="/" className="hover:text-green-600 dark:hover:text-green-400 transition">About</Link></li>
              </ul>
            </div>

            <div>
              <p className="text-gray-900 dark:text-white font-semibold mb-3">Legal</p>
              <ul className="space-y-2">
                <li><Link to="/" className="hover:text-green-600 dark:hover:text-green-400 transition">Privacy Policy</Link></li>
                <li><Link to="/" className="hover:text-green-600 dark:hover:text-green-400 transition">Terms of Service</Link></li>
              </ul>
            </div>
          </div>

          <div className="md:col-span-1 flex flex-col items-start md:items-end gap-4 text-sm text-gray-600 dark:text-gray-300">

            <p className="max-w-xs md:text-right text-gray-800 dark:text-white">
              Building modern web experiences.
            </p>

            <div className="flex items-center gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-green-600 dark:hover:text-green-400 transition hover:scale-110"
              >
                <Github size={20} />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-green-600 dark:hover:text-green-400 transition hover:scale-110"
              >
                <Linkedin size={20} />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-green-600 dark:hover:text-green-400 transition hover:scale-110"
              >
                <Instagram size={20} />
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-green-600 dark:hover:text-green-400 transition hover:scale-110"
              >
                <Youtube size={20} />
              </a>
            </div>

            <p className="text-xs md:text-right text-gray-500 dark:text-gray-400 mt-2">
              © {new Date().getFullYear()} Your Company Name. All rights reserved.
            </p>

          </div>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
