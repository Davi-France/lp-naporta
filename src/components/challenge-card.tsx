import type { Challenge } from '@/types/types';
import React from 'react';
import {
  FaMobileAlt,
  FaServer,
  FaDesktop,
  FaGithub,
  FaCheckCircle,
  FaStar,
  FaReact,
  FaNodeJs,
  FaDatabase
} from 'react-icons/fa';
import { SiNestjs, SiTypescript, SiTailwindcss, SiDart, SiFlutter } from 'react-icons/si';

interface ChallengeCardProps {
  challenge: Challenge;
}

const ChallengeCard: React.FC<ChallengeCardProps> = ({ challenge }) => {
  const getIcon = () => {
    switch (challenge.challengeType) {
      case 'mobile':
        return <FaMobileAlt className="text-blue-600" size={28} />;
      case 'backend':
        return <FaServer className="text-green-600" size={28} />;
      case 'frontend':
        return <FaDesktop className="text-purple-600" size={28} />;
      default:
        return <FaCheckCircle className="text-gray-600" size={28} />;
    }
  };

  const getTechIcon = (tech: string) => {
    const techIcons: { [key: string]: any } = {
      flutter: <SiFlutter className="text-blue-500" />,
      dart: <SiDart className="text-blue-400" />,
      react: <FaReact className="text-cyan-500" />,
      typescript: <SiTypescript className="text-blue-600" />,
      nestjs: <SiNestjs className="text-red-500" />,
      nodejs: <FaNodeJs className="text-green-600" />,
      tailwind: <SiTailwindcss className="text-teal-500" />,
      mongodb: <FaDatabase className="text-green-500" />,
      postgresql: <FaDatabase className="text-blue-700" />,
      api: <FaServer className="text-gray-600" />,
      sqlite: <FaDatabase className="text-gray-500" />,
      hive: <FaDatabase className="text-yellow-600" />,
      jwt: <FaCheckCircle className="text-orange-500" />,
      prisma: <FaDatabase className="text-gray-800" />,
      vite: <FaCheckCircle className="text-purple-600" />,
      axios: <FaCheckCircle className="text-indigo-600" />
    };

    return techIcons[tech] || <FaCheckCircle className="text-gray-400" />;
  };

  const getTypeColor = () => {
    switch (challenge.challengeType) {
      case 'mobile':
        return 'border-blue-200 bg-blue-50 hover:bg-blue-100';
      case 'backend':
        return 'border-green-200 bg-green-50 hover:bg-green-100';
      case 'frontend':
        return 'border-purple-200 bg-purple-50 hover:bg-purple-100';
      default:
        return 'border-gray-200 bg-gray-50';
    }
  };

  return (
    <div className={`rounded-2xl border-2 p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${getTypeColor()}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            {getIcon()}
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">{challenge.title}</h3>
            <div className="flex items-center mt-1">
              <span className="text-sm font-medium px-2 py-1 rounded-full bg-white text-gray-700">
                {challenge.challengeType.toUpperCase()}
              </span>
            </div>
          </div>
        </div>
        <a
          href={challenge.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
          title="Ver repositório no GitHub"
        >
          <FaGithub className="text-gray-800" size={24} />
        </a>
      </div>

      {/* Description */}
      <p className="text-gray-600 mb-6 line-clamp-3">
        {challenge.description}
      </p>

      <div className="mb-6">
        <h4 className="font-semibold text-gray-700 mb-3 flex items-center">
          <FaCheckCircle className="mr-2 text-gray-500" />
          Tecnologias utilizadas
        </h4>
        <div className="flex flex-wrap gap-2">
          {challenge.techs.map((tech, index) => (
            <div
              key={index}
              className="flex items-center space-x-1 bg-white px-3 py-1.5 rounded-full shadow-sm"
              title={challenge.techNames[index]}
            >
              {getTechIcon(tech)}
              <span className="text-sm font-medium text-gray-700 ml-1">
                {challenge.techNames[index]}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h4 className="font-semibold text-gray-700 mb-2">Requisitos atendidos:</h4>
        <ul className="space-y-1">
          {challenge.requirements.slice(0, 3).map((req, index) => (
            <li key={index} className="flex items-start">
              <FaCheckCircle className="text-green-500 mr-2 mt-0.5 flex-shrink-0" size={14} />
              <span className="text-sm text-gray-600">{req}</span>
            </li>
          ))}
          {challenge.requirements.length > 3 && (
            <li className="text-sm text-gray-500 pl-6">
              + {challenge.requirements.length - 3} requisitos...
            </li>
          )}
        </ul>
      </div>

      {challenge.bonus.length > 0 && (
        <div>
          <h4 className="font-semibold text-gray-700 mb-2 flex items-center">
            <FaStar className="mr-2 text-yellow-500" />
            Bônus implementados:
          </h4>
          <div className="flex flex-wrap gap-2">
            {challenge.bonus.map((bonus, index) => (
              <span
                key={index}
                className="text-xs font-medium bg-yellow-100 text-yellow-800 px-2.5 py-1 rounded-full"
              >
                {bonus}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ChallengeCard;