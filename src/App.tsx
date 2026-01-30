import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Command, Code, Monitor, Rocket, Moon, Terminal, Leaf, Settings, Key } from 'lucide-react';
import { generateWebsite } from './lib/ai';
import { initialConfig } from './types/ai';
import type { AIWebsiteConfig } from './types/ai';
import { Renderer } from './components/Renderer';

function App() {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [config, setConfig] = useState<AIWebsiteConfig>(initialConfig);
  const [apiKey, setApiKey] = useState('');
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    const envKey = import.meta.env.VITE_OPENAI_API_KEY;
    const storedKey = localStorage.getItem('openai_api_key');
    
    if (envKey && envKey !== 'your_openai_api_key_here') {
      setApiKey(envKey);
    } else if (storedKey) {
      setApiKey(storedKey);
    }
  }, []);

  const handleApiKeyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const key = e.target.value;
    setApiKey(key);
    localStorage.setItem('openai_api_key', key);
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    // Optimistic UI update for JSON panel
    setConfig(prev => ({ ...prev, vibe: "analyzing..." }));
    
    try {
      const newConfig = await generateWebsite(prompt, apiKey);
      if (newConfig) setConfig(newConfig);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const presets = [
    { icon: Rocket, label: "Bold Startup", prompt: "Bold Startup - Aggressive Growth", desc: "AGGRESSIVE GROWTH" },
    { icon: Moon, label: "Calm Journal", prompt: "Calm Journal - Peaceful Reflection", desc: "PEACEFUL REFLECTION" },
    { icon: Terminal, label: "Cyber Terminal", prompt: "Cyber Terminal - Futuristic Data", desc: "FUTURISTIC DATA" },
    { icon: Leaf, label: "Eco Nature", prompt: "Eco Nature - Organic & Fresh", desc: "ORGANIC & FRESH" },
  ];

  return (
    <div className="flex h-screen w-full bg-main text-white overflow-hidden font-sans">
      {/* LEFT SIDEBAR - Imagination Layer */}
      <aside className="w-[450px] flex flex-col border-r border-white/10 bg-sidebar p-8 overflow-y-auto">
        {/* Brand */}
        <div className="flex items-center gap-2 mb-12">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
            <Sparkles size={16} />
          </div>
          <span className="font-bold tracking-wider text-blue-400 text-sm">VIBE-TO-APP</span>
        </div>

        {/* Hero Text */}
        <div className="mb-8">
          <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Dream it.<br />See it.
          </h1>
          <p className="text-gray-400 leading-relaxed">
            Describe the feeling of your application, and our AI will instantly generate the interface, style, and structure.
          </p>
        </div>

        {/* Input Area */}
        <div className="relative group mb-8">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleGenerate();
              }
            }}
            placeholder="Describe your vibe... (e.g. 'A luxury fashion brand landing page')"
            className="w-full h-32 bg-card border border-white/10 rounded-xl p-4 text-white placeholder:text-gray-600 resize-none focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
          />
          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="absolute bottom-4 right-4 p-2 bg-transparent text-accent hover:text-white hover:scale-110 transition-all disabled:opacity-50"
          >
            {isLoading ? <div className="w-5 h-5 border-2 border-accent border-t-transparent rounded-full animate-spin" /> : <Sparkles size={20} />}
          </button>
        </div>

        {/* Intent Panel (JSON) */}
        <div className="mb-8 bg-[#0f1115] rounded-lg border border-white/10 overflow-hidden">
          <div className="flex justify-between items-center px-4 py-2 border-b border-white/10 bg-white/5">
            <div className="flex items-center gap-2 text-xs text-gray-400 font-mono">
              <Code size={12} />
              <span>AI Intent Classification</span>
            </div>
            <span className="text-[10px] font-bold bg-accent/20 text-accent px-1.5 py-0.5 rounded">JSON</span>
          </div>
          <div className="p-4 font-mono text-xs text-blue-300 overflow-x-auto">
            <pre>{JSON.stringify({
              vibe: config.vibe,
              layout: config.layout,
              domain: "landing-page",
              visualMotifs: prompt.split(' ').slice(0, 3)
            }, null, 2)}</pre>
          </div>
        </div>

        {/* Presets */}
        <div className="mb-8">
          <p className="text-xs font-bold text-gray-500 tracking-wider mb-4">TRY A VIBE</p>
          <div className="grid grid-cols-2 gap-3">
            {presets.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setPrompt(preset.prompt);
                  handleGenerate();
                }}
                className="flex items-center gap-3 p-3 bg-card border border-white/10 rounded-xl hover:bg-white/5 hover:border-white/20 transition-all text-left group"
              >
                <div className="text-gray-400 group-hover:text-white transition-colors">
                  <preset.icon size={20} />
                </div>
                <div>
                  <div className="font-semibold text-sm">{preset.label}</div>
                  <div className="text-[10px] text-gray-500 font-medium">{preset.desc}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* API Key Settings */}
        <div className="mt-auto border-t border-white/10 pt-6">
          <button 
            onClick={() => setShowSettings(!showSettings)}
            className="flex items-center gap-2 text-xs text-gray-500 hover:text-white transition-colors mb-4"
          >
            <Settings size={14} />
            <span>Settings</span>
          </button>
          
          {showSettings && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="bg-card border border-white/10 rounded-xl p-4"
            >
              <label className="block text-xs text-gray-400 mb-2 flex items-center gap-2">
                <Key size={12} />
                OpenAI API Key
              </label>
              <input 
                type="password" 
                value={apiKey}
                onChange={handleApiKeyChange}
                placeholder="sk-..."
                className="w-full bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-accent"
              />
              <p className="text-[10px] text-gray-600 mt-2">
                Key is stored locally. Leave empty to use simulation mode.
              </p>
            </motion.div>
          )}
        </div>
      </aside>

      {/* RIGHT PREVIEW AREA - Rendering Layer */}
      <main className="flex-1 p-8 flex items-center justify-center bg-[radial-gradient(#2d3748_1px,transparent_1px)] [background-size:24px_24px]">
        <motion.div 
          layout
          className="w-full max-w-[1200px] h-[800px] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col ring-1 ring-white/10"
        >
          {/* Browser Bar */}
          <div className="h-12 bg-gray-100 border-b border-gray-200 flex items-center px-4 gap-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <div className="flex-1 bg-white h-8 rounded-md border border-gray-200 flex items-center justify-center text-xs text-gray-400 font-mono">
              https://velocity.vibe.app
            </div>
          </div>

          {/* Browser Content */}
          <div className="flex-1 relative bg-white">
            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex flex-col items-center justify-center text-gray-400"
                >
                  <div className="w-16 h-16 border-4 border-gray-200 border-t-accent rounded-full animate-spin mb-4" />
                  <p className="animate-pulse">Dreaming up your website...</p>
                </motion.div>
              ) : (
                <Renderer config={config} />
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </main>
    </div>
  );
}

export default App;