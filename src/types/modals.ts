import type { Language, ImageAnnotation } from '@/types';

export type AspirantType = 'beginner' | 'college' | 'working' | 'repeater';

export interface BeginnerOrientationModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onSelectStartingTopic: (topicId: string) => void;
}

export interface InteractiveImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  titleEn: string;
  titleGu: string;
  captionEn: string;
  captionGu: string;
  source: string;
  annotations?: ImageAnnotation[];
  language: Language;
}
