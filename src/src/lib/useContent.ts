import { useState, useEffect } from 'react';
import { contentData } from './content';

export function useContent() {
  const [content, setContent] = useState(contentData);

  useEffect(() => {
    // Allow runtime content updates via localStorage for admin
    const adminContent = localStorage.getItem('evo-lens-content');
    if (adminContent) {
      try {
        setContent(JSON.parse(adminContent));
      } catch (e) {
        console.error('Failed to parse admin content', e);
      }
    }
  }, []);

  const updateContent = (newContent: typeof contentData) => {
    setContent(newContent);
    localStorage.setItem('evo-lens-content', JSON.stringify(newContent));
  };

  return { content, updateContent };
}