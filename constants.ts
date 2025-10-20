
import { SectionData } from './types';

export const ARCHITECTURE_DATA: SectionData = {
  title: "Mobile App Architecture",
  items: [
    { name: "Frontend", value: "React Native with Expo for cross-platform (iOS & Android) development." },
    { name: "State Management", value: "React Context API or Zustand for lightweight global state." },
    { name: "Backend", value: "Firebase Functions (Node.js) for serverless, scalable logic." },
    { name: "Database", value: "Firestore (NoSQL) for flexible data storage of user profiles and catalogs." },
    { name: "Authentication", value: "Firebase Authentication for secure user sign-in (Email, Google)." },
    { name: "Storage", value: "Google Cloud Storage (via Firebase) for storing user-uploaded images." }
  ]
};

export const AI_MODEL_DATA: SectionData = {
  title: "AI Image & Catalog Generation",
  items: [
    { name: "Image Analysis", value: "OpenCV for pre-processing (background removal, resizing)." },
    { name: "Object Detection", value: "TensorFlow Lite model on-device to identify clothing items." },
    { name: "Catalog Generation", value: "Gemini API ('gemini-2.5-flash-image') to generate creative catalog variations and lifestyle backgrounds." },
    { name: "Descriptive Text", value: "Gemini API ('gemini-2.5-flash') to generate engaging product descriptions and styling tips." },
    { name: "Video Catalogs", value: "Use generated images to create short slideshow-style videos or use Veo for advanced video generation." }
  ]
};

export const AFFILIATE_LINK_DATA: SectionData = {
  title: "Affiliate Link Generation",
  items: [
    { name: "Product Matching", value: "Use AI-generated tags (from Gemini) to query affiliate network APIs (e.g., Amazon Associates, Rakuten)." },
    { name: "Visual Search", value: "Implement reverse image search against partner product databases for accurate matching." },
    { name: "Dynamic Links", value: "Algorithm to construct affiliate links on-the-fly with the user's unique affiliate ID." },
    { name: "Link Shortening", value: "Integrate with a service like Bitly (API) for clean, shareable links." },
    { name: "Fallback", value: "If no direct match is found, link to a broader category page on the affiliate site." }
  ]
};

export const DEV_STACK_DATA: SectionData = {
  title: "Free Development Tools & Platforms",
  items: [
    { name: "Mobile Framework", value: "React Native + Expo (Free tier covers development and basic build services)." },
    { name: "Cloud Platform", value: "Google Cloud Platform (Firebase) Free Tier (Spark Plan)." },
    { name: "Database", value: "MongoDB Atlas Free Tier (M0 Cluster) as an alternative to Firestore." },
    { name: "AI/ML API", value: "Gemini API Free Tier for powerful image and text generation." },
    { name: "Version Control", value: "GitHub for source code management and collaboration." },
    { name: "CI/CD", value: "GitHub Actions for automated testing and build pipelines." }
  ]
};

export const TESTING_STRATEGY_DATA: SectionData = {
  title: "Testing Strategy",
  items: [
    { name: "Unit Testing", value: "Jest and React Testing Library for testing individual components and functions." },
    { name: "Integration Testing", value: "Test interactions between the mobile app and Firebase backend services." },
    { name: "E2E Testing", value: "Detox or Maestro for simulating user flows across the entire application on simulators." },
    { name: "Performance", value: "Benchmarking image processing times and API response latency." },
    { name: "Compatibility", value: "Testing on a range of iOS and Android devices/versions using Expo's tools." },
    { name: "Security", value: "Vulnerability scanning of dependencies and Firebase security rule validation." }
  ]
};

export const DEPLOYMENT_DATA: SectionData = {
  title: "Deployment Strategy",
  items: [
    { name: "CI/CD Pipeline", value: "GitHub Actions to trigger builds on every push to the main branch." },
    { name: "iOS Deployment", value: "Expo Application Services (EAS) Build to create ipa files, then upload to TestFlight & App Store." },
    { name: "Android Deployment", value: "EAS Build to create aab files, then upload to Google Play Console internal testing & production tracks." },
    { name: "Backend Deployment", value: "Firebase CLI for deploying cloud functions and Firestore rules." },
    { name: "Monitoring", value: "Firebase Performance Monitoring and Crashlytics to track app health post-launch." }
  ]
};
