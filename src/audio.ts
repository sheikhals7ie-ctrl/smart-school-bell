export const playBellSound = async () => {
  const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
  if (!AudioContextClass) return;
  const ctx = new AudioContextClass();

  const playNote = (freq: number, start: number, dur: number) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.type = 'sine';
    // Slightly detuned second oscillator for a richer bell sound
    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.connect(gain);
    osc2.frequency.setValueAtTime(freq * 2.01, ctx.currentTime + start);
    
    osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
    
    // Attack, Decay, Sustain, Release envelope
    gain.gain.setValueAtTime(0, ctx.currentTime + start);
    gain.gain.linearRampToValueAtTime(0.8, ctx.currentTime + start + 0.05); // quick attack
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + dur); // long decay
    
    osc.start(ctx.currentTime + start);
    osc2.start(ctx.currentTime + start);
    
    osc.stop(ctx.currentTime + start + dur);
    osc2.stop(ctx.currentTime + start + dur);
  };

  // Play a simple Ding-Dong (E5 -> C5)
  playNote(659.25, 0, 1.5); // E5
  playNote(523.25, 0.4, 2.0); // C5
  
  // Wait for the sound to roughly finish before resolving
  return new Promise((resolve) => setTimeout(resolve, 2500));
};

export const playVoiceAnnouncement = (text: string, lang: 'ar' | 'en') => {
  return new Promise<void>((resolve) => {
    if (!('speechSynthesis' in window)) {
      resolve();
      return;
    }
    
    // Stop any ongoing speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'ar' ? 'ar-SA' : 'en-US';
    utterance.rate = 0.85; // Slightly slower
    utterance.pitch = 1.0;
    
    utterance.onend = () => resolve();
    utterance.onerror = (e) => {
      console.error("Speech synthesis error", e);
      resolve();
    };
    
    window.speechSynthesis.speak(utterance);
    
    // Fallback resolve in case onend never fires (happens in some browsers)
    setTimeout(resolve, 6000);
  });
};

export const initAudioContext = () => {
    // Just a dummy ping to unlock audio context on mobile browsers
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      const ctx = new AudioContextClass();
      ctx.resume();
    }
    if ('speechSynthesis' in window) {
      // Create a silent utterance to unlock speech synthesis
      const utterance = new SpeechSynthesisUtterance('');
      utterance.volume = 0;
      window.speechSynthesis.speak(utterance);
    }
};
