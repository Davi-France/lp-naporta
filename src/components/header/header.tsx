import React from 'react';
import { FaGithub, FaLinkedin, FaGlobe } from 'react-icons/fa';
import Logo from '@/assets/logonaporta.svg';
interface HeaderProps {
  userName?: string;
  portfolioUrl?: string;
}

const Header: React.FC<HeaderProps> = ({
  userName = "Davi França",
  portfolioUrl = "https://portfolio-davi-franca-dev.vercel.app/"
}) => {
  const naPortaOrange = '#FF6B00';
  const naPortaDark = '#1A1A1A';

  return (
    <header
      className="shadow-md"
      style={{ backgroundColor: naPortaOrange }}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row justify-between items-center">

          <div className="flex items-center mb-4 md:mb-0">
            <div className="mr-4">

            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">
                Desafios Técnicos
              </h1>
              <p className="text-white/90 text-sm md:text-base">
                Projetos desenvolvidos para a naPorta
              </p>
            </div>
          </div>

          <div className="mb-4 md:mb-0">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
              <div className="text-center">
                <img
                  src={Logo}
                  alt="Na Porta Logo"
                  className="h-12 w-12"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end">
            <div className="mb-2">
              <a
                href={portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                    <span
                      className="font-bold"
                      style={{ color: naPortaOrange }}
                    >
                      DF
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-white group-hover:text-white/90 transition-colors">
                      {userName}
                    </p>
                    <p className="text-white/80 text-sm group-hover:text-white/70 transition-colors">
                      Full Stack Developer
                    </p>
                  </div>
                </div>
              </a>
            </div>

            <div className="flex space-x-3">
              <a
                href="https://github.com/Davi-France"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors duration-300"
                title="GitHub"
              >
                <FaGithub className="text-white" size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/davifran%C3%A7a/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors duration-300"
                title="LinkedIn"
              >
                <FaLinkedin className="text-white" size={18} />
              </a>
              <a
                href={portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors duration-300"
                title="Portfólio"
              >
                <FaGlobe className="text-white" size={18} />
              </a>
            </div>
          </div>

        </div>
      </div>

      <div className="h-1 w-full" style={{ backgroundColor: naPortaDark }}></div>
    </header>
  );
};

export default Header;