import React from 'react';
import type { Challenge } from './types/types';
import ChallengeCard from './components/challenge-card';
import {
  FaReact,
  FaNodeJs,
  FaDatabase,
} from 'react-icons/fa';
import {
  SiGo,
  SiTypescript,
  SiTailwindcss,
  SiNestjs,
  SiMongodb,
  SiVite,
  SiJsonwebtokens,
  SiHive
} from 'react-icons/si';
import { FaFlutter } from 'react-icons/fa6';
import Header from './components/header/header';

const App: React.FC = () => {
  const challenges: Challenge[] = [
    {
      id: 1,
      title: 'Desafio Mobile',
      description: 'Aplicativo Flutter para gestão de pedidos com funcionalidades de listagem, detalhes, mapa de rotas e armazenamento local.',
      techs: ['flutter', 'GO', 'api', 'SiHive', 'hive'],
      techNames: ['Flutter', 'GO', 'API REST', 'Hive', 'Offline First'],
      repoUrl: 'https://github.com/Davi-France/naporta-mobile',
      requirements: [
        'Aplicativo construído em Flutter',
        'Offline first com banco de dados local',
        'Scroll infinito na listagem de pedidos',
        'Tela de detalhes do pedido',
        'Mapa com rota de entrega',
        'Layout seguindo protótipo fornecido',
        'Criação de pedido',
      ],
      bonus: ['Clean Code', 'Arquitetura MVVM', 'Criação de pedido'],
      challengeType: 'mobile'
    },
    {
      id: 2,
      title: 'Desafio Backend',
      description: 'API REST para gestão de pedidos com autenticação JWT, banco de dados e operações CRUD completas.',
      techs: ['nestjs', 'nodejs', 'mongodb', 'jwt', 'typeorm', 'GO'],
      techNames: ['NestJS', 'Node.js', 'MongoDB', 'JWT', 'TypeORM', 'REST API', 'GO'],
      repoUrl: 'https://github.com/Davi-France/naporta-backend',
      requirements: [
        'API construída em Node.js usando NestJS',
        'Autenticação com JWT (Bearer token)',
        'Banco de dados MongoDB',
        'GO como Microsserviço',
        'TypeORM como ORM',
        'Padrões REST',
        'Script para popular banco de dados',
        'Testes automatizados com JEST',
      ],
      bonus: ['Clean Code', 'Testes automatizados', 'Linter', 'GO'],
      challengeType: 'backend'
    },
    {
      id: 3,
      title: 'Desafio Frontend',
      description: 'Interface web em React para consumo da API de pedidos, desenvolvida para integração completa com o backend.',
      techs: ['react', 'typescript', 'tailwind', 'vite', 'axios', 'api', 'shadcnUi'],
      techNames: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Axios', 'API Integration', 'ShadcnUi'],
      repoUrl: 'https://github.com/Davi-France/naporta-frontend',
      requirements: [
        'Interface construída com React e TypeScript',
        'Consumo da API de backend',
        'Layout responsivo e moderno',
        'Integração completa com endpoints',
      ],
      bonus: ['Componentização', 'Testes', 'ShadcnUI'],
      challengeType: 'frontend'
    }
  ];

  const technologies = [
    { name: 'Flutter', icon: <FaFlutter className="text-3xl text-blue-500" />, color: 'bg-blue-100 text-blue-800' },
    { name: 'GO', icon: <SiGo className="text-3xl text-blue-400" />, color: 'bg-blue-100 text-blue-800' },
    { name: 'React', icon: <FaReact className="text-3xl text-cyan-500" />, color: 'bg-cyan-100 text-cyan-800' },
    { name: 'TypeScript', icon: <SiTypescript className="text-3xl text-blue-600" />, color: 'bg-blue-100 text-blue-800' },
    { name: 'NestJS', icon: <SiNestjs className="text-3xl text-red-500" />, color: 'bg-red-100 text-red-800' },
    { name: 'Node.js', icon: <FaNodeJs className="text-3xl text-green-600" />, color: 'bg-green-100 text-green-800' },
    { name: 'MongoDB', icon: <SiMongodb className="text-3xl text-green-500" />, color: 'bg-green-100 text-green-800' },
    { name: 'TypeORM', icon: <FaDatabase className="text-3xl text-purple-600" />, color: 'bg-purple-100 text-purple-800' },
    { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-3xl text-teal-500" />, color: 'bg-teal-100 text-teal-800' },
    { name: 'Vite', icon: <SiVite className="text-3xl text-purple-500" />, color: 'bg-purple-100 text-purple-800' },
    { name: 'Hive', icon: <SiHive className="text-3xl text-gray-600" />, color: 'bg-gray-100 text-gray-800' },
    { name: 'JWT', icon: <SiJsonwebtokens className="text-3xl text-orange-500" />, color: 'bg-orange-100 text-orange-800' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">

      <Header
        userName="Davi França"
        portfolioUrl="https://portfolio-davi-franca-dev.vercel.app/"
      />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Desafios Concluídos</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            Três projetos desenvolvidos para o processo seletivo da naPorta,
            abrangendo Mobile, Backend e Frontend com tecnologias modernas.
          </p>
        </div>

        {/* Challenges Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {challenges.map((challenge) => (
            <ChallengeCard key={challenge.id} challenge={challenge} />
          ))}
        </div>

        {/* Technologies Summary */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Tecnologias Utilizadas</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
            {technologies.map((tech, index) => (
              <div key={index} className="flex flex-col items-center p-4 rounded-xl hover:scale-105 transition-transform duration-300">
                <div className={`mb-3 p-3 rounded-full ${tech.color}`}>
                  {tech.icon}
                </div>
                <span className="font-medium text-gray-700 text-center">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center py-8 border-t border-gray-200">
          <p className="text-gray-600 mb-4">
            Projetos desenvolvidos para o processo seletivo da <span className="font-semibold text-blue-600">naPorta</span>
          </p>
          <p className="text-gray-500 text-sm">
            Todos os repositórios estão disponíveis no GitHub •
            Email de contato: davifrancajobs@gmail.com
          </p>
        </footer>
      </main>
    </div>
  );
};

export default App;