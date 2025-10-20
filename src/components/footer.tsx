import React from "react";

export default function Footer() {
    return (       
        <footer className="fixed inset-x-0 bottom-0 text-center p-5 pb-10">
            <div className="flex justify-center gap-10">
                hello
                <a 
                href="https://github.com/BruhCoVr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white no-underline hover:text-gray-400 transition-colors duration-300">
                    {/* <FaGithub size={24} /> */}
                </a>

                {/* <a 
                href="https://www.instagram.com/vrgv_2005/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white no-underline hover:text-pink-400 transition-colors duration-300">
                    <FaInstagram size={24} />
                </a>
                <a 
                href="https://ca.linkedin.com/in/vladimir-ramon-grinfelds-ventura-2171372a7?trk=people-guest_people_search-card" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white no-underline hover:text-blue-400 transition-colors duration-300">
                    <FaLinkedinIn size={24} />
                </a> */}
            </div>
            </footer>
    );
}
