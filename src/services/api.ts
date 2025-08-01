export interface ContentItem {
  id: number;
  title: string;
  content: string;
}

export const fetchContent = async (): Promise<ContentItem[]> => {
  try {
    // In a real app, this would be an actual API call
    // For demo purposes, we're using mock data
    const mockData: ContentItem[] = [
      { id: 1, title: 'First Item', content: 'This is the content for the first item' },
      { id: 2, title: 'Second Item', content: 'This is the content for the second item' },
      { id: 3, title: 'Third Item', content: 'This is the content for the third item' },
    ];
    
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockData), 500); // Simulate network delay
    });
  } catch (error) {
    console.error('Error fetching content:', error);
    throw error;
  }
};