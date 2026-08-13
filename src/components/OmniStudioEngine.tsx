import React, { useState, useEffect } from 'react';
import { 
  Clapperboard, 
  Sparkles, 
  Camera, 
  Music, 
  Play, 
  Pause, 
  Film, 
  Upload, 
  Layers, 
  Check, 
  Volume2,
  RefreshCw,
  Sliders
} from 'lucide-react';
import { OmniReelResult } from '../types';
import { saveAsset } from '../utils/storage';

export const OmniStudioEngine: React.FC = () => {
  const [productName, setProductName] = useState('Lumina Sound Pod');
  const [productCategory, setProductCategory] = useState('Audio Tech');
  const [vibeStyle, setVibeStyle] = useState('Cyberpunk Tokyo Neon');
  const [audioMood, setAudioMood] = useState('Lo-Fi Synthwave & Sub-bass Ambient');
  const [imageFile, setImageFile] = useState<string | null>(null);
  
  const [reelResult, setReelResult] = useState<OmniReelResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [isPlayingReel, setIsPlayingReel] = useState(false);
  const [activeFrameIndex, setActiveFrameIndex] = useState(0);

  const vibePresets = [
    { name: 'Cyberpunk Tokyo Neon', bg: 'from-purple-900 to-pink-900', desc: 'Saturated neon refractions, dark rain wet glass, lens flare' },
    { name: 'Minimalist Nordic Luxury', bg: 'from-stone-800 to-amber-950', desc: 'Soft directional light, travertine stone, warm muted tones' },
    { name: 'Warm Editorial Sunset', bg: 'from-amber-900 to-rose-900', desc: 'Golden hour sunlight, long shadows, organic warmth' },
    { name: 'Futuristic Holographic Studio', bg: 'from-blue-900 to-cyan-950', desc: 'Volumetric mist, laser accents, sleek metallic reflection' }
  ];

  const productPresets = [
    { name: 'Lumina Sound Pod', cat: 'Audio Tech' },
    { name: 'Midnight Chrono Watch', cat: 'Luxury Horology' },
    { name: 'Aero Obsidian Drone', cat: 'Robotics' },
    { name: 'Solar Bloom Perfume', cat: 'Beauty & Fragrance' }
  ];

  const generateVibeReel = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/omni/generate-reel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productName,
          productCategory,
          vibeStyle,
          imageBase64: imageFile
        }),
      });
      const data = await res.json();
      if (!data.error) {
        setReelResult(data);
        setActiveFrameIndex(0);
        saveAsset({
          title: `${productName} - ${vibeStyle} Vibe Reel`,
          engine: 'omni-studio',
          type: 'reel',
          folder: 'Omni Vibe Reels',
          tags: [productName, vibeStyle, 'Vibe Reel'],
          content: `# ${productName} - ${vibeStyle} Vibe Reel\n\n**Audio Mood:** ${data.audioTrack}\n**Voiceover Script:** "${data.voiceoverScript}"\n\n## Storyboard Frames\n${data.frames.map((f: any, i: number) => `### Frame ${i + 1}: ${f.shotType}\n${f.caption}\nPrompt: _${f.prompt}_\n`).join('\n')}\n`
        });
      }
    } catch (err) {
      console.error('Omni Reel generation error', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    generateVibeReel();
  }, []);

  // Frame Auto-play animation when reel is playing
  useEffect(() => {
    let interval: any;
    if (isPlayingReel && reelResult?.frames?.length) {
      interval = setInterval(() => {
        setActiveFrameIndex((prev) => (prev + 1) % reelResult.frames.length);
      }, 3000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlayingReel, reelResult]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      setImageFile(base64);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-4 md:p-8 font-sans overflow-y-auto">
      <div className="max-w-7xl mx-auto space-y-6 pt-2 pb-16">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-800 pb-6">
          <div>
            <div className="flex items-center gap-2 text-rose-400 font-mono text-xs mb-1">
              <Clapperboard className="w-4 h-4" />
              <span>GEMINI OMNI FLASH + NANO BANANA FLASH LITE</span>
            </div>
            <h1 className="text-3xl font-black font-tomorrow text-white">
              Omni Product <span className="text-rose-500">Studio</span>
            </h1>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-neutral-400 bg-neutral-900 border border-neutral-800 p-2 rounded-xl">
            <Film className="w-4 h-4 text-rose-400" />
            <span>Style: <strong className="text-white">{vibeStyle}</strong></span>
          </div>
        </div>

        {/* Setup Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Column 1: Product Selection & Image */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 space-y-4">
            <h3 className="font-bold font-tomorrow text-base text-white flex items-center gap-2">
              <Camera className="w-4 h-4 text-rose-400" />
              Product Subject
            </h3>

            {/* Presets */}
            <div className="grid grid-cols-2 gap-2">
              {productPresets.map((p) => (
                <button
                  key={p.name}
                  onClick={() => {
                    setProductName(p.name);
                    setProductCategory(p.cat);
                  }}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    productName === p.name 
                      ? 'border-rose-500 bg-neutral-800' 
                      : 'border-neutral-800 bg-neutral-950 hover:border-neutral-700'
                  }`}
                >
                  <div className="text-xs font-bold text-white truncate">{p.name}</div>
                  <div className="text-[10px] text-neutral-400 truncate">{p.cat}</div>
                </button>
              ))}
            </div>

            {/* Manual Name Input */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono text-neutral-400 uppercase">Product Name</label>
              <input
                type="text"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="w-full bg-black border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white outline-none font-sans"
              />
            </div>

            {/* Photo Upload */}
            <div>
              <label className="text-[10px] font-mono text-neutral-400 uppercase mb-1 block">Reference Photo (Optional)</label>
              <label className="border border-dashed border-neutral-800 hover:border-rose-500 bg-black/60 p-3 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors text-xs text-neutral-300">
                <Upload className="w-4 h-4 text-rose-400" />
                <span>{imageFile ? 'Photo Loaded' : 'Upload Product Photo'}</span>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            </div>
          </div>

          {/* Column 2: Vibe Style Presets */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 space-y-4">
            <h3 className="font-bold font-tomorrow text-base text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-rose-400" />
              Cinematic Vibe Aesthetics
            </h3>

            <div className="space-y-2">
              {vibePresets.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => setVibeStyle(preset.name)}
                  className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                    vibeStyle === preset.name 
                      ? 'border-rose-500 bg-neutral-800' 
                      : 'border-neutral-800 bg-neutral-950 hover:border-neutral-700'
                  }`}
                >
                  <div>
                    <div className="text-xs font-bold text-white">{preset.name}</div>
                    <div className="text-[10px] text-neutral-400 truncate max-w-xs">{preset.desc}</div>
                  </div>
                  {vibeStyle === preset.name && <Check className="w-4 h-4 text-rose-400 shrink-0" />}
                </button>
              ))}
            </div>
          </div>

          {/* Column 3: Audio Track & Action */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <h3 className="font-bold font-tomorrow text-base text-white flex items-center gap-2">
                <Music className="w-4 h-4 text-rose-400" />
                Soundtrack Sync
              </h3>

              <div className="space-y-2">
                {['Lo-Fi Synthwave & Sub-bass Ambient', 'Nordic Piano & Soft Chillout', 'High Energy Electro Cyber Pulse', 'Acoustic Warmth & Organic Strings'].map((track) => (
                  <button
                    key={track}
                    onClick={() => setAudioMood(track)}
                    className={`w-full p-2.5 rounded-xl border text-left text-xs font-mono transition-all cursor-pointer flex items-center justify-between ${
                      audioMood === track 
                        ? 'border-rose-500 bg-neutral-800 text-white' 
                        : 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:text-white'
                    }`}
                  >
                    <span className="truncate">{track}</span>
                    <Volume2 className="w-3.5 h-3.5 shrink-0" />
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={generateVibeReel}
              disabled={loading}
              className="w-full bg-rose-600 hover:bg-rose-500 disabled:bg-neutral-800 text-white font-mono font-bold text-xs py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-lg"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  <span>Synthesizing Reel Frames...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Cinematic Vibe Reel</span>
                </>
              )}
            </button>
          </div>

        </div>

        {/* Output Reel & Storyboard */}
        {reelResult && (
          <div className="space-y-6">
            
            {/* Reel Cinema Preview Banner */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 relative overflow-hidden">
              <div className="flex flex-col md:flex-row gap-6 items-center">
                
                {/* Hero Frame Viewer */}
                <div className="w-full md:w-1/2 aspect-video bg-black rounded-xl border border-neutral-800 overflow-hidden relative flex items-center justify-center group shadow-2xl">
                  {reelResult.heroImageUrl ? (
                    <img 
                      src={reelResult.heroImageUrl} 
                      alt={reelResult.reelTitle}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-center p-6 space-y-2">
                      <Film className="w-10 h-10 text-rose-500 mx-auto animate-pulse" />
                      <div className="font-tomorrow font-bold text-sm text-white">
                        {reelResult.frames?.[activeFrameIndex]?.shotType || 'Hero Shot'}
                      </div>
                      <p className="text-xs text-neutral-400 max-w-sm">
                        {reelResult.frames?.[activeFrameIndex]?.description}
                      </p>
                    </div>
                  )}

                  {/* Play/Pause Overlay Controls */}
                  <button
                    onClick={() => setIsPlayingReel(!isPlayingReel)}
                    className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer"
                  >
                    <div className="p-4 rounded-full bg-rose-600 text-white shadow-xl">
                      {isPlayingReel ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
                    </div>
                  </button>

                  <div className="absolute bottom-3 left-3 bg-black/80 px-2.5 py-1 rounded font-mono text-[10px] text-rose-300 border border-neutral-800">
                    FRAME 0{activeFrameIndex + 1} / 0{reelResult.frames.length}
                  </div>
                </div>

                {/* Reel Specs & Mood Script */}
                <div className="w-full md:w-1/2 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 bg-rose-950 text-rose-300 border border-rose-800 rounded text-[10px] font-mono font-bold">
                      {reelResult.modelEngine}
                    </span>
                    <span className="text-xs font-mono text-neutral-400">Audio: {reelResult.audioMood}</span>
                  </div>

                  <h2 className="text-2xl font-bold font-tomorrow text-white">
                    {reelResult.reelTitle}
                  </h2>

                  <div className="bg-black/60 p-4 rounded-xl border border-neutral-800 space-y-1">
                    <div className="text-[10px] font-mono text-neutral-400 uppercase">Voiceover Mood Script</div>
                    <p className="text-sm italic text-neutral-200 font-serif leading-relaxed">
                      "{reelResult.moodScript}"
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setIsPlayingReel(!isPlayingReel)}
                      className="bg-rose-600 hover:bg-rose-500 text-white px-5 py-2.5 rounded-xl font-mono text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      {isPlayingReel ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      <span>{isPlayingReel ? 'Pause Vibe Reel' : 'Play Vibe Reel Simulator'}</span>
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* Frame-by-Frame Storyboard Timeline */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
              <h3 className="font-bold font-tomorrow text-lg text-white mb-4 flex items-center gap-2">
                <Layers className="w-5 h-5 text-rose-400" />
                Shot-by-Shot Reel Storyboard
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {reelResult.frames.map((frame, idx) => (
                  <button
                    key={frame.frameNumber}
                    onClick={() => {
                      setActiveFrameIndex(idx);
                      setIsPlayingReel(false);
                    }}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      activeFrameIndex === idx 
                        ? 'border-rose-500 bg-neutral-800 shadow-xl' 
                        : 'border-neutral-800 bg-neutral-950 hover:border-neutral-700'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-xs mb-2">
                      <span className="text-rose-400 font-bold">FRAME 0{frame.frameNumber}</span>
                      <span className="text-neutral-400 text-[10px]">{frame.shotType}</span>
                    </div>

                    <div className="font-bold text-white text-xs mb-1">
                      {frame.cameraMotion}
                    </div>

                    <p className="text-xs text-neutral-400 leading-relaxed">
                      {frame.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
