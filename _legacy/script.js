document.addEventListener('DOMContentLoaded', () => {
    const promptInput = document.getElementById('promptInput');
    const generateBtn = document.getElementById('generateBtn');
    const websitePreview = document.getElementById('websitePreview');
    const presetCards = document.querySelectorAll('.preset-card');
    const jsonPreview = document.getElementById('jsonPreview');

    // Theme generators
    const themes = {
        colors: {
            nature: ['#2d6a4f', '#40916c', '#52b788', '#74c69d', '#d8f3dc'],
            space: ['#0b3d91', '#1e3a8a', '#3b82f6', '#60a5fa', '#93c5fd'],
            cyberpunk: ['#f72585', '#7209b7', '#3a0ca3', '#4361ee', '#4cc9f0'],
            dark: ['#000000', '#1a1a1a', '#333333', '#4d4d4d', '#666666'],
            pastel: ['#ffcdb2', '#ffb4a2', '#e5989b', '#b5838d', '#6d6875'],
            ocean: ['#03045e', '#0077b6', '#00b4d8', '#90e0ef', '#caf0f8'],
            fire: ['#6a040f', '#9d0208', '#d00000', '#dc2f02', '#e85d04'],
            default: ['#4f46e5', '#818cf8', '#c7d2fe', '#e0e7ff', '#ffffff']
        },
        fonts: [
            "'Inter', sans-serif",
            "'Playfair Display', serif",
            "'Roboto Mono', monospace",
            "'Poppins', sans-serif",
            "'Merriweather', serif"
        ]
    };

    // Event Listeners
    generateBtn.addEventListener('click', handleGenerate);
    promptInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleGenerate();
        }
    });

    presetCards.forEach(card => {
        card.addEventListener('click', () => {
            promptInput.value = card.dataset.prompt;
            handleGenerate();
        });
    });

    function handleGenerate() {
        const prompt = promptInput.value.trim();
        if (!prompt) return;

        setLoading(true);
        updateIntentPanel(prompt, true);

        // Simulate AI processing time
        setTimeout(() => {
            const websiteData = generateWebsiteData(prompt);
            updateIntentPanel(prompt, false, websiteData);
            renderWebsite(websiteData);
            setLoading(false);
        }, 1500);
    }

    function setLoading(isLoading) {
        if (isLoading) {
            generateBtn.classList.add('loading');
            generateBtn.innerHTML = '⏳';
            generateBtn.disabled = true;
            websitePreview.innerHTML = `
                <div class="empty-state">
                    <div class="pulse-circle"></div>
                    <p>Dreaming up your website...</p>
                </div>
            `;
        } else {
            generateBtn.classList.remove('loading');
            generateBtn.innerHTML = '✨';
            generateBtn.disabled = false;
        }
    }

    function updateIntentPanel(prompt, isLoading, data = null) {
        if (isLoading) {
            jsonPreview.textContent = JSON.stringify({
                vibe: "analyzing...",
                layout: "calculating...",
                domain: "processing...",
                visualMotifs: ["..."]
            }, null, 2);
        } else {
            const keywords = prompt.toLowerCase().split(' ');
            jsonPreview.textContent = JSON.stringify({
                vibe: data.themeName,
                layout: "responsive-hero-grid",
                domain: "landing-page",
                visualMotifs: keywords.slice(0, 3)
            }, null, 2);
        }
    }

    function generateWebsiteData(prompt) {
        // Simple keyword analysis to determine theme
        const lowerPrompt = prompt.toLowerCase();
        let colorTheme = 'default';
        let themeName = 'Modern';
        
        if (lowerPrompt.includes('green') || lowerPrompt.includes('nature') || lowerPrompt.includes('forest') || lowerPrompt.includes('dragon') || lowerPrompt.includes('eco')) {
            colorTheme = 'nature';
            themeName = 'Organic Nature';
        }
        else if (lowerPrompt.includes('space') || lowerPrompt.includes('sky') || lowerPrompt.includes('blue')) {
            colorTheme = 'space';
            themeName = 'Deep Space';
        }
        else if (lowerPrompt.includes('cyber') || lowerPrompt.includes('neon') || lowerPrompt.includes('future') || lowerPrompt.includes('terminal')) {
            colorTheme = 'cyberpunk';
            themeName = 'Cyberpunk';
        }
        else if (lowerPrompt.includes('dark') || lowerPrompt.includes('night') || lowerPrompt.includes('black') || lowerPrompt.includes('bold')) {
            colorTheme = 'dark';
            themeName = 'Dark Mode';
        }
        else if (lowerPrompt.includes('pink') || lowerPrompt.includes('soft') || lowerPrompt.includes('cute') || lowerPrompt.includes('journal')) {
            colorTheme = 'pastel';
            themeName = 'Soft Pastel';
        }
        else if (lowerPrompt.includes('water') || lowerPrompt.includes('sea') || lowerPrompt.includes('ocean')) {
            colorTheme = 'ocean';
            themeName = 'Ocean Blue';
        }
        else if (lowerPrompt.includes('fire') || lowerPrompt.includes('red') || lowerPrompt.includes('hot')) {
            colorTheme = 'fire';
            themeName = 'Intense Fire';
        }

        const palette = themes.colors[colorTheme];
        const font = themes.fonts[Math.floor(Math.random() * themes.fonts.length)];

        return {
            prompt: prompt,
            themeName: themeName,
            theme: {
                primary: palette[0],
                secondary: palette[1],
                accent: palette[2],
                background: colorTheme === 'dark' ? '#1a1a1a' : '#ffffff',
                text: colorTheme === 'dark' ? '#ffffff' : '#1e293b',
                font: font
            },
            content: {
                hero: {
                    title: generateTitle(prompt),
                    subtitle: generateSubtitle(prompt),
                    cta: "Explore Now"
                },
                features: [
                    { title: "Unique Vision", desc: "Inspired by " + prompt },
                    { title: "Creative Flow", desc: "Designed for imagination" },
                    { title: "Limitless", desc: "Beyond boundaries" }
                ]
            }
        };
    }

    function generateTitle(prompt) {
        // Remove common words to find the core subject
        const words = prompt.split(' ').filter(w => w.length > 3);
        const coreSubject = words.length > 0 ? words[words.length - 1] : "Creation";
        
        const prefixes = ["The Future of", "Welcome to", "Discover", "Simply", "Pure"];
        return `${prefixes[Math.floor(Math.random() * prefixes.length)]} ${capitalize(coreSubject)}`;
    }

    function generateSubtitle(prompt) {
        const templates = [
            `Where ${prompt} comes to life in digital form.`,
            `A unique experience inspired by the concept of ${prompt}.`,
            `Immerse yourself in the aesthetic of ${prompt}.`,
            `Redefining what a website can be with ${prompt}.`
        ];
        return templates[Math.floor(Math.random() * templates.length)];
    }

    function capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    function renderWebsite(data) {
        const style = `
            font-family: ${data.theme.font};
            color: ${data.theme.text};
            background-color: ${data.theme.background};
            height: 100%;
            overflow-y: auto;
        `;

        const html = `
            <div style="${style}" class="generated-site">
                <nav style="padding: 1.5rem 2rem; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid ${data.theme.secondary}20;">
                    <h2 style="font-weight: 800; color: ${data.theme.primary}; font-size: 1.25rem;">${data.prompt.split(' ')[0].toUpperCase()}</h2>
                    <div style="display: flex; gap: 1.5rem; font-size: 0.9rem;">
                        <a href="#" style="color: ${data.theme.text}; text-decoration: none; opacity: 0.8;">Home</a>
                        <a href="#" style="color: ${data.theme.text}; text-decoration: none; opacity: 0.8;">Features</a>
                        <a href="#" style="color: ${data.theme.text}; text-decoration: none; opacity: 0.8;">Contact</a>
                    </div>
                </nav>

                <header style="padding: 5rem 2rem; text-align: center; background: linear-gradient(180deg, ${data.theme.background} 0%, ${data.theme.secondary}10 100%);">
                    <h1 style="font-size: 3rem; margin-bottom: 1rem; color: ${data.theme.primary}; line-height: 1.2;">${data.content.hero.title}</h1>
                    <p style="font-size: 1.1rem; margin-bottom: 2rem; max-width: 500px; margin-left: auto; margin-right: auto; opacity: 0.7;">${data.content.hero.subtitle}</p>
                    <button style="
                        padding: 0.8rem 2rem;
                        font-size: 1rem;
                        background-color: ${data.theme.primary};
                        color: white;
                        border: none;
                        border-radius: 4px;
                        cursor: pointer;
                        font-weight: 500;
                        box-shadow: 0 4px 6px -1px ${data.theme.primary}40;
                    ">
                        ${data.content.hero.cta}
                    </button>
                </header>

                <section style="padding: 4rem 2rem; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; max-width: 900px; margin: 0 auto;">
                    ${data.content.features.map(feature => `
                        <div style="
                            padding: 1.5rem;
                            background: ${data.theme.background};
                            border: 1px solid ${data.theme.secondary}20;
                            border-radius: 8px;
                            text-align: center;
                        ">
                            <h3 style="color: ${data.theme.secondary}; margin-bottom: 0.5rem; font-size: 1.1rem;">${feature.title}</h3>
                            <p style="opacity: 0.6; font-size: 0.9rem;">${feature.desc}</p>
                        </div>
                    `).join('')}
                </section>
                
                <footer style="padding: 2rem; text-align: center; margin-top: auto; border-top: 1px solid ${data.theme.secondary}10;">
                    <p style="opacity: 0.4; font-size: 0.8rem;">Generated by Vibe-to-App</p>
                </footer>
            </div>
        `;

        websitePreview.innerHTML = html;
    }
});