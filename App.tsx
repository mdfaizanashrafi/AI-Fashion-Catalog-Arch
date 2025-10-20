import React from 'react';
import SectionCard from './components/SectionCard';
import ArchitectureDiagram from './components/ArchitectureDiagram';
import { 
  ARCHITECTURE_DATA, 
  AI_MODEL_DATA, 
  AFFILIATE_LINK_DATA, 
  DEV_STACK_DATA, 
  TESTING_STRATEGY_DATA,
  DEPLOYMENT_DATA
} from './constants';
import { ArchitectureIcon, AiIcon, LinkIcon, StackIcon, TestIcon, DeployIcon, GithubIcon } from './components/IconComponents';
import ImageUpload from './components/ImageUpload';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        
        <header className="text-center mb-10 border-b border-blue-400/20 pb-6">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300 mb-2">
            AI Fashion Catalog Architect
          </h1>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            A comprehensive ecosystem design for a mobile AI app that converts clothing images into interactive catalogs with automated affiliate marketing.
          </p>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-gray-700 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-blue-500 transition-colors"
          >
            <GithubIcon className="w-5 h-5 mr-2" />
            View Project on GitHub
          </a>
        </header>

        <ImageUpload />

        <main className="mt-12">
          <ArchitectureDiagram />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            <SectionCard title={ARCHITECTURE_DATA.title} items={ARCHITECTURE_DATA.items} icon={<ArchitectureIcon />} />
            <SectionCard title={AI_MODEL_DATA.title} items={AI_MODEL_DATA.items} icon={<AiIcon />} />
            <SectionCard title={AFFILIATE_LINK_DATA.title} items={AFFILIATE_LINK_DATA.items} icon={<LinkIcon />} />
            <SectionCard title={DEV_STACK_DATA.title} items={DEV_STACK_DATA.items} icon={<StackIcon />} />
            <SectionCard title={TESTING_STRATEGY_DATA.title} items={TESTING_STRATEGY_DATA.items} icon={<TestIcon />} />
            <SectionCard title={DEPLOYMENT_DATA.title} items={DEPLOYMENT_DATA.items} icon={<DeployIcon />} />
          </div>
        </main>

        <footer className="text-center mt-12 pt-6 border-t border-blue-400/20 text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} AI Fashion Catalog Architect. All Rights Reserved.</p>
          <p className="mt-1">Designed with a mobile-first, free-tier philosophy.</p>
        </footer>

      </div>
    </div>
  );
};

export default App;