import { useMemo } from 'react';
import { getTemplateManifest } from '../src/templates';
import { PortfolioData, Experience, Project } from '../types';

export const usePortfolioDataMerged = (portfolioData: PortfolioData) => {
  const mergedData = useMemo(() => {
    // 1. If no template is selected, just return the raw data (or you could provide a default fallback)
    if (!portfolioData.templateId) return portfolioData;

    // 2. Fetch the template manifest
    const manifest = getTemplateManifest(portfolioData.templateId);
    if (!manifest || !manifest.dummyData) return portfolioData;

    // 3. Fallback logic: For every string field, if it's empty, use the dummyData.
    // For arrays (experiences, projects), if they have 0 length, use dummyData.
    const dummy = manifest.dummyData;

    const useFallbackStr = (userStr: string | undefined, dummyStr?: string) => 
      (userStr && userStr.trim() !== '') ? userStr : (dummyStr || '');

    const useFallbackArr = <T,>(userArr: T[] | undefined, dummyArr?: T[]) => 
      (userArr && userArr.length > 0) ? userArr : (dummyArr || []);

    const merged: PortfolioData = {
      ...portfolioData,
      name: useFallbackStr(portfolioData.name, dummy.name),
      title: useFallbackStr(portfolioData.title, dummy.title),
      bio: useFallbackStr(portfolioData.bio, dummy.bio),
      github: useFallbackStr(portfolioData.github, dummy.github),
      linkedin: useFallbackStr(portfolioData.linkedin, dummy.linkedin),
      email: useFallbackStr(portfolioData.email, dummy.email),
      instagram: useFallbackStr(portfolioData.instagram || '', dummy.instagram),
      twitter: useFallbackStr(portfolioData.twitter || '', dummy.twitter),
      skills: useFallbackArr(portfolioData.skills, dummy.skills),
      experiences: useFallbackArr<Experience>(portfolioData.experiences, dummy.experiences) as Experience[],
      projects: useFallbackArr<Project>(portfolioData.projects, dummy.projects) as Project[],
    };

    return merged;
  }, [portfolioData]);

  // Return the merged data which is guaranteed to look good for the selected template
  return mergedData;
};
