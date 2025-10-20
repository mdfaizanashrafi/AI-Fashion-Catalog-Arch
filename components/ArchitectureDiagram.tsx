
import React from 'react';
import { MobileIcon, CloudIcon, DatabaseIcon, AiIcon, LinkIcon, AuthIcon } from './IconComponents';

// A single block in the diagram
const ArchBlock: React.FC<{ icon: React.ReactNode; title: string; subtitle: string; className?: string }> = ({ icon, title, subtitle, className }) => (
  <div className={`flex flex-col items-center justify-center p-4 bg-gray-800 border border-gray-600 rounded-lg text-center shadow-md ${className}`}>
    <div className="text-blue-400 mb-2">{icon}</div>
    <p className="font-bold text-white">{title}</p>
    <p className="text-xs text-gray-400">{subtitle}</p>
  </div>
);

// An arrow connecting blocks
const Arrow: React.FC<{ text: string; className: string, isVertical?: boolean }> = ({ text, className, isVertical = false }) => (
    <div className={`absolute flex items-center justify-center ${className}`}>
        <div className="text-blue-300 text-[10px] font-mono bg-gray-900 px-1 z-10">{text}</div>
        <div className="absolute w-full h-full">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="text-gray-500">
                <defs>
                    <marker id="arrowhead" markerWidth="5" markerHeight="3.5" refX="0" refY="1.75" orient="auto">
                        <polygon points="0 0, 5 1.75, 0 3.5" fill="currentColor" />
                    </marker>
                </defs>
                {isVertical ? (
                     <line x1="50%" y1="0" x2="50%" y2="100%" stroke="currentColor" strokeWidth="1" markerEnd="url(#arrowhead)" />
                ) : (
                    <line x1="0" y1="50%" x2="100%" y2="50%" stroke="currentColor" strokeWidth="1" markerEnd="url(#arrowhead)" />
                )}
            </svg>
        </div>
    </div>
);


const ArchitectureDiagram: React.FC = () => {
  return (
    <div className="bg-gray-900/50 backdrop-blur-md border border-blue-400/20 rounded-lg p-6 md:p-8 shadow-2xl shadow-blue-900/20">
      <h2 className="text-2xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-teal-200">
        System Architecture Flow
      </h2>
      <div className="relative grid grid-cols-5 grid-rows-3 gap-x-4 gap-y-8 md:gap-y-12 h-[450px] md:h-[400px]">
        {/* Row 1 */}
        <div className="col-start-1 col-span-5 flex justify-center items-center">
             <ArchBlock icon={<MobileIcon />} title="Mobile App" subtitle="React Native + Expo" />
        </div>
        
        {/* Row 2 */}
        <ArchBlock icon={<AuthIcon/>} title="Firebase Auth" subtitle="User Management" className="col-start-1 row-start-2"/>
        <ArchBlock icon={<CloudIcon />} title="Firebase Functions" subtitle="Backend Logic" className="col-start-2 row-start-2"/>
        <ArchBlock icon={<DatabaseIcon />} title="Firestore & Storage" subtitle="Data & Image Buckets" className="col-start-3 row-start-2"/>
        <ArchBlock icon={<AiIcon />} title="Gemini & TFLite" subtitle="AI/ML Processing" className="col-start-4 row-start-2"/>
        <ArchBlock icon={<LinkIcon />} title="Affiliate Networks" subtitle="External APIs" className="col-start-5 row-start-2"/>

        {/* Connections from Mobile to Backend Services */}
        <Arrow text="Auth" className="h-1/2 top-[25%] left-[10%] w-[0px]" isVertical={true} />
        <Arrow text="Image Upload" className="h-1/2 top-[25%] left-[30%] w-[0px]" isVertical={true} />
        <Arrow text="API Call" className="h-1/2 top-[25%] left-[50%] w-[0px]" isVertical={true} />

        {/* Connections between backend services */}
        <Arrow text="Trigger" className="w-[10%] left-[20%] top-[41.5%]" />
        <Arrow text="R/W Data" className="w-[10%] left-[40%] top-[41.5%]" />
        <Arrow text="Process" className="w-[10%] left-[60%] top-[41.5%]" />
        <Arrow text="Fetch Links" className="w-[10%] left-[80%] top-[41.5%]" />

        {/* Connections back to Mobile App (Conceptual) */}
        <div className="absolute top-[58.5%] left-0 w-full h-[1px] bg-gray-700" />
        <div className="absolute text-teal-300 text-[10px] font-mono bg-gray-900 px-1 z-10 left-1/2 -translate-x-1/2 top-[58.5%] -translate-y-1/2">
            Catalog & Link Response
        </div>
        <div className="absolute top-[58.5%] left-[50%] h-[15%] w-[1px] bg-gray-700" />
        <div className="absolute top-[73.5%] left-[50%] w-[0px] h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[6px] border-t-gray-500" />

      </div>
    </div>
  );
};

export default ArchitectureDiagram;
