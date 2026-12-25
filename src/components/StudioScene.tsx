import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import StudioPortrait from './StudioPortrait';
import scene from '../assets/images/hermione-studio-backdrop.webp';
import portraitCutout from '../assets/images/hermione-studio-dark-clean.webp';
import obsidian from '../assets/images/hermione-studio-obsidian.webp';
import silver from '../assets/images/hermione-studio-silver-soft.webp';

export default function StudioScene({ theme }: { theme: 'light' | 'dark' }) {
  const [showAlternate, setShowAlternate] = useState(false);
  const toggle = () => setShowAlternate((value) => !value);
  return (
    <div className="studio-layout">
      <div className="studio-scene-frame">
        <picture className="studio-scene-photo">
          <img src={scene} alt="" aria-hidden="true" draggable={false} />
        </picture>
        <div className="studio-scene-portrait">
          <StudioPortrait name="Prince Hermione" baseUrl={portraitCutout} revealUrl={theme === 'light' ? obsidian : silver}
            showAlternate={showAlternate} onToggle={toggle} />
        </div>
      </div>
      <div className="studio-intro">
        <p className="studio-eyebrow">Portfolio</p>
        <h1><span>Prince</span> <span>Hermione</span></h1>
        <p className="studio-intro-caption">Information Technology</p>
      </div>
      <button type="button" className="studio-aura-control" onClick={toggle} aria-pressed={showAlternate}>
        <span className="studio-aura-icon"><Sparkles size={18} strokeWidth={1.6} /></span>
        <span><strong>{showAlternate ? 'Show original' : 'Show aura'}</strong><small>Switch portrait</small></span>
      </button>
    </div>
  );
}
