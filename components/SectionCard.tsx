
import React from 'react';
import { SectionItem } from '../types';

interface SectionCardProps {
  title: string;
  items: SectionItem[];
  icon: React.ReactNode;
}

const SectionCard: React.FC<SectionCardProps> = ({ title, items, icon }) => {
  return (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-blue-400/20 rounded-lg p-6 shadow-lg hover:shadow-blue-500/20 hover:border-blue-400/40 transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex items-start mb-4">
        <div className="bg-gray-700 p-3 rounded-full mr-4 text-blue-300">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-100 mt-2">{title}</h3>
      </div>
      <ul className="space-y-3 text-gray-300">
        {items.map((item, index) => (
          <li key={index} className="flex">
            <svg className="w-5 h-5 mr-2 text-teal-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <div>
              <span className="font-semibold text-gray-200">{item.name}:</span> {item.value}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SectionCard;
