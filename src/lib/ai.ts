import type { AIWebsiteConfig } from '../types/ai';

const themes = {
  colors: {
    nature: { primary: '#2d6a4f', secondary: '#40916c', background: '#d8f3dc', text: '#1b4332' },
    space: { primary: '#3b82f6', secondary: '#60a5fa', background: '#0f172a', text: '#f8fafc' },
    cyberpunk: { primary: '#f72585', secondary: '#4cc9f0', background: '#0b0e14', text: '#e2e8f0' },
    dark: { primary: '#ffffff', secondary: '#a3a3a3', background: '#000000', text: '#ffffff' },
    pastel: { primary: '#b5838d', secondary: '#ffb4a2', background: '#fff1e6', text: '#6d6875' },
    ocean: { primary: '#00b4d8', secondary: '#90e0ef', background: '#caf0f8', text: '#03045e' },
    fire: { primary: '#d00000', secondary: '#e85d04', background: '#370617', text: '#ffba08' },
    default: { primary: '#4f46e5', secondary: '#818cf8', background: '#ffffff', text: '#1e293b' }
  },
  fonts: [
    "'Inter', sans-serif",
    "'Playfair Display', serif",
    "'JetBrains Mono', monospace",
    "'Poppins', sans-serif"
  ]
};

export async function generateWebsite(prompt: string, apiKey?: string): Promise<AIWebsiteConfig> {
  if (apiKey) {
    try {
      return await generateWithOpenAI(prompt, apiKey);
    } catch (error) {
      console.error("OpenAI Generation failed, falling back to heuristic:", error);
    }
  }

  // Simulate network delay for "thinking"
  await new Promise(resolve => setTimeout(resolve, 1500));

  const lowerPrompt = prompt.toLowerCase();
  let themeKey: keyof typeof themes.colors = 'default';
  let layout: AIWebsiteConfig['layout'] = 'minimal';

  // Heuristic Interpretation Layer
  if (lowerPrompt.includes('green') || lowerPrompt.includes('nature') || lowerPrompt.includes('forest')) themeKey = 'nature';
  else if (lowerPrompt.includes('space') || lowerPrompt.includes('sky')) themeKey = 'space';
  else if (lowerPrompt.includes('cyber') || lowerPrompt.includes('tech') || lowerPrompt.includes('future')) {
    themeKey = 'cyberpunk';
    layout = 'bento';
  }
  else if (lowerPrompt.includes('dark') || lowerPrompt.includes('bold')) {
    themeKey = 'dark';
    layout = 'hero-split';
  }
  else if (lowerPrompt.includes('pink') || lowerPrompt.includes('soft') || lowerPrompt.includes('cute')) {
    themeKey = 'pastel';
    layout = 'centered';
  }
  else if (lowerPrompt.includes('water') || lowerPrompt.includes('ocean')) themeKey = 'ocean';
  else if (lowerPrompt.includes('fire') || lowerPrompt.includes('red')) themeKey = 'fire';

  const theme = themes.colors[themeKey];
  const font = themes.fonts[Math.floor(Math.random() * themes.fonts.length)];

  return {
    vibe: capitalize(themeKey),
    layout,
    theme: {
      ...theme,
      font
    },
    content: {
      hero: {
        title: generateTitle(prompt),
        subtitle: `A unique digital experience inspired by ${prompt}`,
        cta: "Explore " + capitalize(themeKey),
        image: generateImageUrl(`${prompt} ${themeKey} aesthetic wallpaper`, 1200, 600),
        image_prompt: `${prompt} ${themeKey} aesthetic wallpaper`
      },
      sections: [
        {
          type: 'features',
          items: [
            { 
              title: "Concept", 
              description: `Based on: ${prompt}`, 
              icon: "sparkles",
              image: generateImageUrl(`${prompt} concept art`, 400, 300)
            },
            { 
              title: "Aesthetic", 
              description: `${capitalize(themeKey)} visual direction`, 
              icon: "palette",
              image: generateImageUrl(`${themeKey} texture pattern`, 400, 300)
            },
            { 
              title: "Generated", 
              description: "Created instantly by AI", 
              icon: "zap",
              image: generateImageUrl(`futuristic technology abstract`, 400, 300)
            }
          ]
        },
        {
          type: 'stats',
          items: [
            { label: "Active Users", value: "10k+" },
            { label: "Satisfaction", value: "99%" },
            { label: "Uptime", value: "99.9%" }
          ]
        },
        {
          type: 'testimonials',
          items: [
            { quote: "This is absolutely stunning.", author: "Jane Doe", role: "Designer" },
            { quote: "A game changer for our brand.", author: "John Smith", role: "CEO" }
          ]
        }
      ]
    }
  };
}

async function generateWithOpenAI(prompt: string, apiKey: string): Promise<AIWebsiteConfig> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are a creative web design engine. You interpret abstract prompts and generate a complete website configuration JSON.
          
          Return ONLY valid JSON matching this structure:
          
          {
            "vibe": "string (short description)",
            "layout": "minimal" | "bento" | "hero-split" | "centered",
            "theme": {
              "primary": "hex color",
              "secondary": "hex color",
              "background": "hex color",
              "text": "hex color",
              "font": "css font-family string"
            },
            "content": {
              "hero": {
                "title": "string (headline)",
                "subtitle": "string (subheadline)",
                "cta": "string (button text)",
                "image_prompt": "string (detailed description for AI image generator)"
              },
              "sections": [
                // Include at least 3 distinct sections from the following types:
                {
                  "type": "features",
                  "items": [
                    { "title": "string", "description": "string", "icon": "sparkles" | "palette" | "zap" | "monitor" | "code" | "rocket" | "moon" | "terminal" | "leaf", "image_prompt": "string" }
                  ]
                },
                {
                  "type": "testimonials",
                  "items": [
                    { "quote": "string", "author": "string", "role": "string" }
                  ]
                },
                {
                  "type": "stats",
                  "items": [
                    { "label": "string", "value": "string" }
                  ]
                },
                {
                  "type": "about",
                  "title": "string",
                  "description": "string",
                  "image_prompt": "string"
                }
              ]
            }
          }
          
          Be extremely creative with colors and copy. Interpret the user's "vibe" into a visual design.
          For fonts, choose from: 'Inter', 'Playfair Display', 'JetBrains Mono', 'Poppins'.
          Make sure to generate at least 3 sections to make the site scrollable and interactive.`
        },
        {
          role: "user",
          content: `Generate a website concept for: "${prompt}"`
        }
      ],
      response_format: { type: "json_object" }
    })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(`OpenAI API Error: ${response.status} ${JSON.stringify(errorData)}`);
  }

  const data = await response.json();
  const content = JSON.parse(data.choices[0].message.content);
  
  // Generate the Hero Image using DALL-E 3 (Highest Quality)
  const heroImagePromise = generateDalleImage(content.content.hero.image_prompt, apiKey);
  
  // Wait for the hero image
  const heroImageUrl = await heroImagePromise;

  // Transform sections to include images where needed
  const sectionsWithImages = content.content.sections.map((section: any) => {
    if (section.type === 'features') {
      return {
        ...section,
        items: section.items.map((item: any) => ({
          ...item,
          image: generatePlaceholderUrl(item.image_prompt)
        }))
      };
    }
    if (section.type === 'about') {
      return {
        ...section,
        image: generatePlaceholderUrl(section.image_prompt)
      };
    }
    return section;
  });

  return {
    ...content,
    content: {
      ...content.content,
      hero: {
        ...content.content.hero,
        image: heroImageUrl
      },
      sections: sectionsWithImages
    }
  } as AIWebsiteConfig;
}

async function generateDalleImage(prompt: string, apiKey: string): Promise<string> {
  try {
    const response = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "dall-e-3",
        prompt: prompt,
        n: 1,
        size: "1024x1024",
        quality: "standard",
        response_format: "url"
      })
    });

    if (!response.ok) {
      console.warn("DALL-E Generation failed, falling back to placeholder");
      return generatePlaceholderUrl(prompt);
    }

    const data = await response.json();
    return data.data[0].url;
  } catch (error) {
    console.error("DALL-E Error:", error);
    return generatePlaceholderUrl(prompt);
  }
}

function generatePlaceholderUrl(prompt: string): string {
  // Extract keywords for LoremFlickr
  // e.g. "futuristic city with neon lights" -> "city,neon"
  const keywords = prompt.split(' ')
    .filter(w => w.length > 4) // simple heuristic to get nouns/adjectives
    .slice(0, 2)
    .join(',');
    
  return `https://loremflickr.com/800/600/${keywords}?lock=${Math.floor(Math.random() * 1000)}`;
}

function generateImageUrl(prompt: string, width: number, height: number): string {
  // Legacy heuristic fallback
  return generatePlaceholderUrl(prompt);
}

function generateTitle(prompt: string): string {
    const words = prompt.split(' ').filter(w => w.length > 3);
    const core = words.length > 0 ? words[words.length - 1] : "Vision";
    const prefixes = ["The World of", "Project", "Welcome to", "Pure", "Beyond"];
    return `${prefixes[Math.floor(Math.random() * prefixes.length)]} ${capitalize(core)}`;
}

function capitalize(str: string) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
