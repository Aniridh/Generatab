export interface AIWebsiteConfig {
  vibe: string;
  layout: 'minimal' | 'bento' | 'hero-split' | 'centered';
  theme: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
    font: string;
  };
  content: {
    hero: {
      title: string;
      subtitle: string;
      cta: string;
      image: string;
      image_prompt?: string;
    };
    sections: Array<Section>;
  };
}

export type Section = 
  | { 
      type: 'features';
      items: Array<{ 
        title: string; 
        description: string; 
        icon: string;
        image?: string;
        image_prompt?: string;
      }>;
    }
  | { 
      type: 'testimonials';
      items: Array<{ 
        quote: string; 
        author: string; 
        role: string; 
      }>;
    }
  | { 
      type: 'stats';
      items: Array<{ 
        label: string; 
        value: string; 
      }>;
    }
  | { 
      type: 'about';
      title: string;
      description: string;
      image?: string;
      image_prompt?: string;
    };

export const initialConfig: AIWebsiteConfig = {
  vibe: "waiting...",
  layout: "minimal",
  theme: {
    primary: "#6366f1",
    secondary: "#94a3b8",
    background: "#ffffff",
    text: "#1e293b",
    font: "sans-serif"
  },
  content: {
    hero: {
      title: "Waiting for imagination...",
      subtitle: "Describe your vibe to generate a unique website experience.",
      cta: "Start Dreaming",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
    },
    sections: []
  }
};
