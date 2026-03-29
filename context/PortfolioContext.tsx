
import React, { createContext, useContext, useState, useEffect } from 'react';
import { PortfolioData, Experience, Project, PortfolioPurpose } from '../types';
import { auth } from '../firebase';
import {
  saveDraft as firestoreSaveDraft,
  saveVersion as firestoreSaveVersion,
  publishPortfolio as firestorePublish,
  loadPortfolio as firestoreLoadPortfolio
} from '../src/lib/cms';

interface PortfolioContextType {
  portfolioData: PortfolioData;
  updateBasics: (data: Partial<PortfolioData>) => void;
  addExperience: (exp: Experience) => void;
  removeExperience: (id: string) => void;
  addProject: (proj: Project) => void;
  removeProject: (id: string) => void;
  selectTemplate: (templateId: string) => void;
  updateConfig: (key: string, value: any) => void;
  setPurpose: (purpose: PortfolioPurpose) => void;
  updateSkills: (skills: string[]) => void;
  portfolioId: string | null;
  isSaving: boolean;
  isPublishing: boolean;
  saveProgress: () => Promise<void>;
  saveNewVersion: () => Promise<void>;
  publish: () => Promise<void>;
  load: (id: string) => Promise<void>;
}

const initialData: PortfolioData = {
  templateId: undefined,
  templateConfig: {},
  purpose: 'Job Search',
  name: '',
  bio: '',
  title: '',
  skills: [],
  github: '',
  linkedin: '',
  email: '',
  instagram: '',
  twitter: '',
  experiences: [],
  projects: [],
  // Business: Homepage
  logoUrl: '',
  heroHeadline: '',
  heroSubtext: '',
  // Business: About Us
  companyInfo: '',
  brandStory: '',
  teamMembers: [],
  // Business: Contact
  phone: '',
  location: '',
  mapEmbedUrl: '',
  // Business: Blog
  blogPosts: [],
  // Business: Products
  products: [],
  // Business: Landing page
  ctaHeadline: '',
  ctaSubtext: '',
  ctaButtonText: 'Get Started',
  ctaButtonLink: '',
  leadCapturePlaceholder: 'Enter your email…',
  // Business: FAQ
  faqs: [],
  // Business: Testimonials
  testimonials: [],
  // Legacy
  customersCount: '',
  reviews: '',
};


const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(initialData);
  const [portfolioId, setPortfolioId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('portfoli_data');
    if (stored) {
      // Merge stored data with initialData structure to ensure new fields exist
      const parsed = JSON.parse(stored);
      setPortfolioData({ ...initialData, ...parsed });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('portfoli_data', JSON.stringify(portfolioData));
  }, [portfolioData]);

  const updateBasics = (data: Partial<PortfolioData>) => {
    setPortfolioData(prev => ({ ...prev, ...data }));
  };

  const addExperience = (exp: Experience) => {
    setPortfolioData(prev => ({ ...prev, experiences: [...prev.experiences, exp] }));
  };

  const removeExperience = (id: string) => {
    setPortfolioData(prev => ({ ...prev, experiences: prev.experiences.filter(e => e.id !== id) }));
  };

  const addProject = (proj: Project) => {
    setPortfolioData(prev => ({ ...prev, projects: [...prev.projects, proj] }));
  };

  const removeProject = (id: string) => {
    setPortfolioData(prev => ({ ...prev, projects: prev.projects.filter(p => p.id !== id) }));
  };

  const selectTemplate = (templateId: string) => {
    setPortfolioData(prev => ({ ...prev, templateId, templateConfig: {} }));
  };

  const updateConfig = (key: string, value: any) => {
    setPortfolioData(prev => ({
      ...prev,
      templateConfig: {
        ...(prev.templateConfig || {}),
        [key]: value
      }
    }));
  };

  const setPurpose = (purpose: PortfolioPurpose) => {
    setPortfolioData(prev => ({ ...prev, purpose }));
  };

  const updateSkills = (skills: string[]) => {
    setPortfolioData(prev => ({ ...prev, skills }));
  };

  const saveProgress = async () => {
    if (!auth.currentUser || !portfolioId) return;
    setIsSaving(true);
    try {
      await firestoreSaveDraft(portfolioId, auth.currentUser.uid, portfolioData);
    } catch (error) {
      console.error("Save Draft Error:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const saveNewVersion = async () => {
    if (!portfolioId) return;
    setIsSaving(true);
    try {
      await firestoreSaveVersion(portfolioId, portfolioData);
    } catch (error) {
      console.error("Save Version Error:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const publish = async () => {
    if (!portfolioId) return;
    setIsPublishing(true);
    try {
      await firestorePublish(portfolioId, portfolioData);
    } catch (error) {
      console.error("Publish Error:", error);
    } finally {
      setIsPublishing(false);
    }
  };

  const load = async (id: string) => {
    const data = await firestoreLoadPortfolio(id);
    if (data && data.draftContent) {
      setPortfolioData(data.draftContent);
      setPortfolioId(id);
    }
  };

  return (
    <PortfolioContext.Provider value={{
      portfolioData,
      updateBasics,
      addExperience,
      removeExperience,
      addProject,
      removeProject,
      selectTemplate,
      updateConfig,
      setPurpose,
      updateSkills,
      portfolioId,
      isSaving,
      isPublishing,
      saveProgress,
      saveNewVersion,
      publish,
      load
    }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) throw new Error('usePortfolio must be used within a PortfolioProvider');
  return context;
};
