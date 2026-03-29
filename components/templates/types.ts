import { PortfolioData } from '../../types';

export interface TemplateProps {
    data: PortfolioData;
    theme: any; // Using any for now to match the existing theme style object
    isScrolled: boolean;
    scrollToTop: (e: React.MouseEvent) => void;
    isDark: boolean;
}
