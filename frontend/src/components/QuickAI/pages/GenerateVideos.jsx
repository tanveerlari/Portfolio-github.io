import React, { useState, useRef } from 'react'
import { 
  Video, 
  Sparkles, 
  Play, 
  Pause, 
  Download, 
  Copy, 
  Check, 
  RefreshCw, 
  Shuffle, 
  Maximize2, 
  Film, 
  Sliders, 
  Compass, 
  Volume2, 
  VolumeX,
  Upload,
  Image as ImageIcon,
  Flame,
  X
} from 'lucide-react'
import { assets } from '../assets/assets'

const VIDEO_STYLES = [
  { id: 'cinematic', name: 'Cinematic Movie', icon: '🎬' },
  { id: 'drone', name: 'Drone Aerial', icon: '🚁' },
  { id: 'photorealistic', name: 'Photorealistic 4K', icon: '🎥' },
  { id: 'anime', name: 'Anime Motion', icon: '🎨' },
  { id: 'cyberpunk', name: 'Cyberpunk 3D', icon: '⚡' },
  { id: 'macro', name: 'Macro Slow-Mo', icon: '💧' },
]

const CAMERA_MOTIONS = [
  { id: 'pan-right', label: 'Pan Right', icon: '→' },
  { id: 'zoom-in', label: 'Zoom In', icon: '🔍' },
  { id: 'tilt-up', label: 'Tilt Up', icon: '↑' },
  { id: 'orbit', label: 'Orbit 360', icon: '🔄' },
  { id: 'static', label: 'Static', icon: '📐' },
]

const ASPECT_RATIOS = [
  { id: '16:9', label: 'Landscape', desc: '16:9 (YouTube/Film)', iconClass: 'w-5 h-3 rounded-xs border-2 border-current' },
  { id: '9:16', label: 'Portrait', desc: '9:16 (Reels/TikTok)', iconClass: 'w-3 h-5 rounded-xs border-2 border-current' },
  { id: '1:1', label: 'Square', desc: '1:1 (Feed/Post)', iconClass: 'w-4 h-4 rounded-xs border-2 border-current' },
]

const SAMPLE_TEXT_PROMPTS = [
  'A cinematic drone flight over a futuristic neon cyberpunk metropolis in heavy rain',
  'Macro slow-motion shot of a water droplet falling into calm emerald lake, 120fps',
  'Golden sunset over misty mountain peaks with soft moving clouds and warm sunlight',
  'Hyperrealistic Japanese bullet train passing through blooming cherry blossom trees at dusk',
  'Astronaut floating slowly through a swirling colorful cosmic nebula in deep space'
]

const SAMPLE_IMAGE_PROMPTS = [
  'Bring this photo to life: gentle smile, blinking eyes, wind softly blowing hair',
  'Animate camera slowly zooming in with dramatic cinematic lighting and floating dust particles',
  'Make the background water and clouds flow smoothly in slow motion while subject stays focused',
  'Add subtle breathing motion, dynamic sunlight flare passing across the frame'
]

const SAMPLE_STARTING_IMAGES = [
  { id: 'portrait', name: 'Portrait', url: assets.profile_img_1, prompt: 'Gentle smile, blinking eyes, soft natural head turn' },
  { id: 'landscape', name: 'Sunset Mountain', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop', prompt: 'Waves rolling softly on the shore, moving clouds' },
  { id: 'cyber', name: 'Cyber City', url: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=800&auto=format&fit=crop', prompt: 'Neon signs flickering, dynamic highway light trails in rain' }
]

// Royalty-free open web sample clips
const SAMPLE_VIDEOS = [
  {
    id: 1,
    title: 'Cyberpunk Urban Flight',
    prompt: 'A cinematic drone flight over a futuristic neon cyberpunk metropolis in heavy rain',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    poster: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=800&auto=format&fit=crop',
    duration: '5s'
  },
  {
    id: 2,
    title: 'Golden Mountain Sunset',
    prompt: 'Golden sunset over misty mountain peaks with soft moving clouds and warm sunlight',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    poster: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop',
    duration: '10s'
  },
  {
    id: 3,
    title: 'Futuristic Tech Flow',
    prompt: 'Macro slow-motion shot of glowing holographic particles weaving through a quantum processor',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    poster: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop',
    duration: '5s'
  }
]

const GenerateVideos = () => {
  // Mode: 'text' (Text to Video) vs 'image' (Image to Video)
  const [generationMode, setGenerationMode] = useState('image')
  const [prompt, setPrompt] = useState(SAMPLE_IMAGE_PROMPTS[0])
  const [sourceImage, setSourceImage] = useState(SAMPLE_STARTING_IMAGES[0].url)
  const [motionStrength, setMotionStrength] = useState(6) // 1 to 10
  const [selectedStyle, setSelectedStyle] = useState(VIDEO_STYLES[0].id)
  const [selectedMotion, setSelectedMotion] = useState(CAMERA_MOTIONS[1].id)
  const [selectedRatio, setSelectedRatio] = useState('16:9')
  const [duration, setDuration] = useState('5s')
  const [isGenerating, setIsGenerating] = useState(false)
  const [copied, setCopied] = useState(false)
  const [currentVideo, setCurrentVideo] = useState(SAMPLE_VIDEOS[0])
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [previewModal, setPreviewModal] = useState(false)
  const [recentClips, setRecentClips] = useState(SAMPLE_VIDEOS)

  const videoRef = useRef(null)

  // Switch mode helper
  const handleModeChange = (mode) => {
    setGenerationMode(mode)
    if (mode === 'image') {
      if (!sourceImage) setSourceImage(SAMPLE_STARTING_IMAGES[0].url)
      setPrompt(SAMPLE_IMAGE_PROMPTS[0])
    } else {
      setPrompt(SAMPLE_TEXT_PROMPTS[0])
    }
  }

  // Handle local user image upload for image-to-video
  const handleImageUpload = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setSourceImage(url)
    }
  }

  // Random prompt picker
  const handleSurprisePrompt = () => {
    if (generationMode === 'image') {
      const randomIndex = Math.floor(Math.random() * SAMPLE_IMAGE_PROMPTS.length)
      setPrompt(SAMPLE_IMAGE_PROMPTS[randomIndex])
    } else {
      const randomIndex = Math.floor(Math.random() * SAMPLE_TEXT_PROMPTS.length)
      setPrompt(SAMPLE_TEXT_PROMPTS[randomIndex])
    }
  }

  // Play / Pause toggle
  const togglePlay = () => {
    if (!videoRef.current) return
    if (isPlaying) {
      videoRef.current.pause()
      setIsPlaying(false)
    } else {
      videoRef.current.play()
      setIsPlaying(true)
    }
  }

  // Generate video simulation
  const handleGenerate = (e) => {
    e.preventDefault()
    if (!prompt.trim() || isGenerating) return
    if (generationMode === 'image' && !sourceImage) return

    setIsGenerating(true)
    setIsPlaying(false)

    setTimeout(() => {
      const randomSample = SAMPLE_VIDEOS[Math.floor(Math.random() * SAMPLE_VIDEOS.length)]
      const newVideo = {
        id: Date.now(),
        title: prompt.slice(0, 32) + '...',
        prompt: prompt,
        videoUrl: randomSample.videoUrl,
        poster: generationMode === 'image' && sourceImage ? sourceImage : randomSample.poster,
        duration: duration,
        mode: generationMode
      }

      setCurrentVideo(newVideo)
      setRecentClips(prev => [newVideo, ...prev.slice(0, 2)])
      setIsGenerating(false)
      
      // Auto-play generated video
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.play().catch(() => {})
          setIsPlaying(true)
        }
      }, 300)
    }, 2500)
  }

  // Copy prompt
  const handleCopyPrompt = () => {
    if (!prompt) return
    navigator.clipboard.writeText(prompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Download video file
  const handleDownload = () => {
    if (!currentVideo?.videoUrl) return
    const link = document.createElement('a')
    link.href = currentVideo.videoUrl
    link.download = `QuickAI-Video-${Date.now()}.mp4`
    link.target = '_blank'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className='h-full overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto text-slate-800'>
      
      {/* Top Header */}
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
        <div>
          <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-50 border border-violet-200 text-violet-700 text-xs font-semibold uppercase tracking-wider mb-2'>
            <Film className='w-3.5 h-3.5' /> AI Cinema & Motion Engine
          </div>
          <h1 className='text-2xl sm:text-3xl font-bold tracking-tight text-slate-900'>Generate AI Videos</h1>
          <p className='text-sm text-slate-500 mt-1'>
            Convert text descriptions or animate still photos into fluid, cinematic video motion.
          </p>
        </div>

        <button
          type='button'
          onClick={handleSurprisePrompt}
          className='inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 rounded-lg shadow-2xs transition-all'
        >
          <Shuffle className='w-3.5 h-3.5 text-violet-600' />
          Surprise Prompt
        </button>
      </div>

      {/* Main Studio Grid */}
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-6'>
        
        {/* Left Column: Video Configuration Panel (7 cols on lg) */}
        <form onSubmit={handleGenerate} className='lg:col-span-7 bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-6'>
          <div className='space-y-6'>
            
            {/* Mode Selector Tabs: Image-to-Video vs Text-to-Video */}
            <div>
              <label className='text-xs font-semibold text-slate-700 uppercase tracking-wide block mb-2'>
                Generation Mode
              </label>
              <div className='grid grid-cols-2 p-1 bg-slate-100 rounded-xl gap-1 border border-slate-200/80'>
                <button
                  type='button'
                  onClick={() => handleModeChange('image')}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-semibold transition ${
                    generationMode === 'image'
                      ? 'bg-white text-violet-700 shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <ImageIcon className='w-4 h-4 text-violet-600' />
                  <span>Image to Video (Animate Photo)</span>
                </button>

                <button
                  type='button'
                  onClick={() => handleModeChange('text')}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-semibold transition ${
                    generationMode === 'text'
                      ? 'bg-white text-violet-700 shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Sparkles className='w-4 h-4 text-violet-600' />
                  <span>Text to Video (Prompt Only)</span>
                </button>
              </div>
            </div>

            {/* If in IMAGE TO VIDEO MODE: Reference Image Upload & Selection */}
            {generationMode === 'image' && (
              <div className='p-4 bg-violet-50/40 rounded-2xl border border-violet-100 space-y-4'>
                <div className='flex items-center justify-between'>
                  <label className='text-xs font-bold text-violet-950 uppercase tracking-wide flex items-center gap-1.5'>
                    <ImageIcon className='w-4 h-4 text-violet-600' /> Initial Reference Photo (First Frame)
                  </label>
                  {sourceImage && (
                    <button
                      type='button'
                      onClick={() => setSourceImage(null)}
                      className='text-[11px] text-rose-600 hover:underline font-medium'
                    >
                      Clear Image
                    </button>
                  )}
                </div>

                {sourceImage ? (
                  <div className='flex items-center gap-4 bg-white p-3 rounded-xl border border-violet-200 shadow-2xs'>
                    <div className='w-20 h-20 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0 relative'>
                      <img src={sourceImage} alt='Reference' className='w-full h-full object-cover' />
                    </div>
                    <div className='flex-1 min-w-0'>
                      <p className='text-xs font-semibold text-slate-800 truncate'>
                        Selected Reference Photo
                      </p>
                      <p className='text-[11px] text-slate-500 mt-0.5'>
                        AI will animate motion directly from this image.
                      </p>
                      <label className='inline-flex items-center gap-1.5 text-xs text-violet-600 font-semibold hover:text-violet-700 mt-2 cursor-pointer'>
                        <Upload className='w-3 h-3' /> Change Photo
                        <input type='file' accept='image/*' onChange={handleImageUpload} className='hidden' />
                      </label>
                    </div>
                  </div>
                ) : (
                  <label className='border-2 border-dashed border-violet-300 hover:border-violet-500 rounded-xl p-5 flex flex-col items-center justify-center text-center cursor-pointer bg-white/70 hover:bg-white transition group'>
                    <input type='file' accept='image/*' onChange={handleImageUpload} className='hidden' />
                    <div className='w-10 h-10 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center mb-2 group-hover:scale-110 transition'>
                      <Upload className='w-4 h-4' />
                    </div>
                    <p className='text-xs font-semibold text-slate-800'>
                      Upload image to animate
                    </p>
                    <p className='text-[11px] text-slate-400 mt-0.5'>
                      Supports PNG, JPG, WebP
                    </p>
                  </label>
                )}

                {/* Sample Presets to test */}
                <div>
                  <span className='text-[11px] font-semibold text-slate-500 block mb-2'>
                    Or select a sample photo to animate:
                  </span>
                  <div className='grid grid-cols-3 gap-2'>
                    {SAMPLE_STARTING_IMAGES.map((sample) => (
                      <button
                        key={sample.id}
                        type='button'
                        onClick={() => {
                          setSourceImage(sample.url)
                          setPrompt(sample.prompt)
                        }}
                        className={`p-1 rounded-xl border text-left transition flex items-center gap-2 ${
                          sourceImage === sample.url
                            ? 'border-violet-600 bg-white ring-2 ring-violet-500/20'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <img src={sample.url} alt={sample.name} className='w-9 h-9 rounded-lg object-cover' />
                        <span className='text-[11px] font-medium text-slate-700 truncate'>{sample.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Motion Intensity Slider */}
                <div className='pt-2 border-t border-violet-100/80'>
                  <div className='flex items-center justify-between text-xs mb-1.5'>
                    <span className='font-semibold text-slate-700 flex items-center gap-1'>
                      <Flame className='w-3.5 h-3.5 text-violet-600' /> Motion Intensity: Level {motionStrength}
                    </span>
                    <span className='text-slate-400 text-[11px]'>
                      {motionStrength <= 4 ? 'Subtle Breathing' : motionStrength <= 7 ? 'Balanced Flow' : 'Dramatic Action'}
                    </span>
                  </div>
                  <input
                    type='range'
                    min='1'
                    max='10'
                    value={motionStrength}
                    onChange={(e) => setMotionStrength(Number(e.target.value))}
                    className='w-full accent-violet-600 cursor-pointer'
                  />
                </div>

              </div>
            )}

            {/* Prompt Textarea */}
            <div>
              <div className='flex items-center justify-between mb-2'>
                <label className='text-xs font-semibold text-slate-700 uppercase tracking-wide flex items-center gap-1.5'>
                  <Sparkles className='w-4 h-4 text-violet-600' /> 
                  {generationMode === 'image' ? 'Motion Prompt (How to animate the photo)' : 'Scene Description'}
                </label>
                <span className='text-xs text-slate-400'>{prompt.length}/500</span>
              </div>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value.slice(0, 500))}
                placeholder={
                  generationMode === 'image'
                    ? 'Describe the movement... e.g. "Blink eyes, gentle natural smile, slow camera zoom in with soft lighting"'
                    : 'Describe the video in detail... e.g. "FPV drone descending through a misty bamboo forest at dawn"'
                }
                rows={3}
                required
                className='w-full p-3.5 text-sm rounded-xl border border-slate-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition resize-none placeholder:text-slate-400'
              />

              {/* Quick Tags */}
              <div className='flex items-center gap-2 mt-2.5 overflow-x-auto pb-1 no-scrollbar'>
                <span className='text-[11px] font-medium text-slate-400 shrink-0'>Ideas:</span>
                {(generationMode === 'image' ? SAMPLE_IMAGE_PROMPTS : SAMPLE_TEXT_PROMPTS).slice(0, 3).map((sp, i) => (
                  <button
                    key={i}
                    type='button'
                    onClick={() => setPrompt(sp)}
                    className='text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-2.5 py-1 rounded-md shrink-0 truncate max-w-[220px] transition text-left'
                  >
                    {sp}
                  </button>
                ))}
              </div>
            </div>

            {/* Video Style Selection */}
            <div>
              <label className='text-xs font-semibold text-slate-700 uppercase tracking-wide flex items-center gap-1.5 mb-2.5'>
                <Film className='w-4 h-4 text-violet-600' /> Visual Motion Style
              </label>
              <div className='grid grid-cols-2 sm:grid-cols-3 gap-2.5'>
                {VIDEO_STYLES.map((style) => {
                  const isActive = selectedStyle === style.id
                  return (
                    <button
                      key={style.id}
                      type='button'
                      onClick={() => setSelectedStyle(style.id)}
                      className={`flex items-center gap-2 p-2.5 rounded-xl border text-left transition-all ${
                        isActive
                          ? 'border-violet-600 bg-violet-50/70 text-violet-950 font-medium ring-1 ring-violet-500/30 shadow-2xs'
                          : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className='text-base'>{style.icon}</span>
                      <span className='text-xs truncate'>{style.name}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Camera Motion & Direction */}
            <div>
              <label className='text-xs font-semibold text-slate-700 uppercase tracking-wide flex items-center gap-1.5 mb-2.5'>
                <Compass className='w-4 h-4 text-violet-600' /> Camera Motion
              </label>
              <div className='flex flex-wrap gap-2'>
                {CAMERA_MOTIONS.map((motion) => {
                  const isActive = selectedMotion === motion.id
                  return (
                    <button
                      key={motion.id}
                      type='button'
                      onClick={() => setSelectedMotion(motion.id)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs transition ${
                        isActive
                          ? 'border-violet-600 bg-violet-50 text-violet-900 font-semibold ring-1 ring-violet-500/20'
                          : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white'
                      }`}
                    >
                      <span>{motion.icon}</span>
                      <span>{motion.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Aspect Ratio & Clip Duration */}
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1'>
              <div>
                <label className='text-xs font-semibold text-slate-700 uppercase tracking-wide flex items-center gap-1.5 mb-2'>
                  <Sliders className='w-3.5 h-3.5 text-violet-600' /> Aspect Ratio
                </label>
                <div className='grid grid-cols-3 gap-2'>
                  {ASPECT_RATIOS.map((ratio) => {
                    const isActive = selectedRatio === ratio.id
                    return (
                      <button
                        key={ratio.id}
                        type='button'
                        onClick={() => setSelectedRatio(ratio.id)}
                        className={`flex flex-col items-center justify-center p-2 rounded-xl border text-center transition ${
                          isActive
                            ? 'border-violet-600 bg-violet-50 text-violet-900 font-medium ring-1 ring-violet-500/20'
                            : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white'
                        }`}
                      >
                        <div className={`mb-1 flex items-center justify-center ${ratio.iconClass}`} />
                        <span className='text-[11px] font-medium'>{ratio.id}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <label className='text-xs font-semibold text-slate-700 uppercase tracking-wide flex items-center gap-1.5 mb-2'>
                  <Video className='w-3.5 h-3.5 text-violet-600' /> Clip Duration
                </label>
                <div className='grid grid-cols-2 gap-2'>
                  {['5s', '10s'].map((dur) => (
                    <button
                      key={dur}
                      type='button'
                      onClick={() => setDuration(dur)}
                      className={`p-2.5 rounded-xl border text-xs font-medium transition text-center ${
                        duration === dur
                          ? 'border-violet-600 bg-violet-50 text-violet-900 ring-1 ring-violet-500/20 font-semibold'
                          : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white'
                      }`}
                    >
                      {dur} {dur === '5s' ? '(Smooth 30fps)' : '(Pro Extended)'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Action Button */}
          <div className='pt-4 border-t border-slate-100'>
            <button
              type='submit'
              disabled={isGenerating || !prompt.trim() || (generationMode === 'image' && !sourceImage)}
              className='w-full py-3.5 px-6 rounded-xl font-medium text-white text-sm bg-gradient-to-r from-[#8B5CF6] via-[#7C3AED] to-[#6D28D9] hover:opacity-95 active:scale-[0.99] transition shadow-md shadow-violet-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2'
            >
              {isGenerating ? (
                <>
                  <RefreshCw className='w-4 h-4 animate-spin' />
                  <span>
                    {generationMode === 'image' 
                      ? 'Synthesizing Motion from Photo...' 
                      : `Synthesizing Video Frames (${duration})...`}
                  </span>
                </>
              ) : (
                <>
                  <Video className='w-4 h-4' />
                  <span>
                    {generationMode === 'image'
                      ? 'Animate Image to Video'
                      : 'Generate Cinematic Video'}
                  </span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Right Column: Video Player Canvas (5 cols on lg) */}
        <div className='lg:col-span-5 flex flex-col'>
          <div className='bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs flex-1 flex flex-col justify-between min-h-[480px]'>
            
            {/* Player Header */}
            <div className='flex items-center justify-between pb-4 border-b border-slate-100'>
              <h2 className='text-sm font-semibold text-slate-800 flex items-center gap-2'>
                <Video className='w-4 h-4 text-violet-600' />
                Playback Screen
              </h2>
              {currentVideo && !isGenerating && (
                <div className='flex items-center gap-1.5'>
                  <button
                    type='button'
                    onClick={handleCopyPrompt}
                    title='Copy Prompt'
                    className='p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition'
                  >
                    {copied ? <Check className='w-4 h-4 text-emerald-600' /> : <Copy className='w-4 h-4' />}
                  </button>
                  <button
                    type='button'
                    onClick={() => setPreviewModal(true)}
                    title='Fullscreen'
                    className='p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition'
                  >
                    <Maximize2 className='w-4 h-4' />
                  </button>
                  <button
                    type='button'
                    onClick={handleDownload}
                    title='Download MP4'
                    className='p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition'
                  >
                    <Download className='w-4 h-4' />
                  </button>
                </div>
              )}
            </div>

            {/* Video Player Display */}
            <div className='my-auto py-4 flex flex-col items-center justify-center'>
              {isGenerating ? (
                <div className='w-full aspect-16/10 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col items-center justify-center p-6 text-center space-y-4 relative overflow-hidden text-white'>
                  <div className='absolute inset-0 bg-gradient-to-r from-transparent via-violet-500/20 to-transparent -translate-x-full animate-[shimmer_2s_infinite]' />
                  <div className='w-12 h-12 rounded-full bg-violet-600/30 border border-violet-500 text-violet-400 flex items-center justify-center animate-spin'>
                    <Film className='w-6 h-6' />
                  </div>
                  <div>
                    <p className='text-sm font-semibold'>
                      {generationMode === 'image' 
                        ? 'Extracting Depth & Motion Vectors...' 
                        : 'Rendering Video Diffusion...'}
                    </p>
                    <p className='text-xs text-slate-400 mt-1 max-w-[240px]'>
                      {generationMode === 'image'
                        ? 'Animating still photo elements and applying temporal coherence'
                        : 'Calculating optical trajectories and high-fps temporal consistency'}
                    </p>
                  </div>
                  <div className='w-48 bg-slate-800 h-1.5 rounded-full overflow-hidden'>
                    <div className='bg-violet-500 h-full w-2/3 animate-pulse rounded-full' />
                  </div>
                </div>
              ) : currentVideo ? (
                <div className='relative group w-full flex flex-col items-center'>
                  <div className='relative w-full aspect-16/10 rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-black flex items-center justify-center'>
                    
                    <video
                      ref={videoRef}
                      src={currentVideo.videoUrl}
                      poster={currentVideo.poster}
                      loop
                      playsInline
                      muted={isMuted}
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      className='w-full h-full object-cover'
                    />

                    {/* Overlay Controls */}
                    <div className='absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3.5'>
                      <div className='flex justify-between items-center text-white text-xs'>
                        <span className='bg-black/60 px-2 py-0.5 rounded-md backdrop-blur-xs'>
                          {currentVideo.duration} • 1080p
                        </span>
                        <button
                          type='button'
                          onClick={() => setIsMuted(!isMuted)}
                          className='p-1.5 rounded-full bg-black/60 hover:bg-black/80 transition'
                        >
                          {isMuted ? <VolumeX className='w-3.5 h-3.5' /> : <Volume2 className='w-3.5 h-3.5' />}
                        </button>
                      </div>

                      <div className='flex justify-center items-center'>
                        <button
                          type='button'
                          onClick={togglePlay}
                          className='w-12 h-12 rounded-full bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow-lg transition-transform hover:scale-110 active:scale-95'
                        >
                          {isPlaying ? <Pause className='w-5 h-5' /> : <Play className='w-5 h-5 ml-0.5' />}
                        </button>
                      </div>

                      <div className='flex justify-between items-center text-white text-xs'>
                        <span className='truncate max-w-[200px] text-white/90 font-medium'>
                          {currentVideo.title}
                        </span>
                        <button
                          type='button'
                          onClick={handleDownload}
                          className='inline-flex items-center gap-1 text-[11px] bg-white/20 hover:bg-white/30 px-2 py-1 rounded transition'
                        >
                          <Download className='w-3 h-3' /> Save
                        </button>
                      </div>
                    </div>

                  </div>

                  {/* Play / Pause indicator button */}
                  <div className='mt-3 flex items-center gap-2'>
                    <button
                      type='button'
                      onClick={togglePlay}
                      className='inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-medium hover:bg-slate-800 transition shadow-xs'
                    >
                      {isPlaying ? <Pause className='w-3.5 h-3.5' /> : <Play className='w-3.5 h-3.5' />}
                      {isPlaying ? 'Pause Clip' : 'Play Video'}
                    </button>
                    <button
                      type='button'
                      onClick={handleDownload}
                      className='inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 text-slate-700 rounded-lg text-xs font-medium hover:bg-slate-50 transition'
                    >
                      <Download className='w-3.5 h-3.5' /> Download MP4
                    </button>
                  </div>
                </div>
              ) : (
                <div className='w-full aspect-16/10 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-6 text-center text-slate-400'>
                  <Film className='w-12 h-12 stroke-[1.2] mb-3 text-slate-300' />
                  <p className='text-sm font-medium text-slate-600'>No video generated yet</p>
                </div>
              )}
            </div>

            {/* Prompt bar */}
            {prompt && (
              <div className='pt-3 border-t border-slate-100 text-xs text-slate-500 truncate'>
                <span className='font-semibold text-slate-600'>
                  {generationMode === 'image' ? 'Motion Prompt:' : 'Active Prompt:'}
                </span> "{prompt}"
              </div>
            )}

          </div>
        </div>

      </div>

      {/* Recent Video Generations / Inspiration Grid */}
      <div className='pt-4'>
        <div className='flex items-center justify-between mb-4'>
          <div>
            <h3 className='text-base font-semibold text-slate-800'>Recent Video Clips & Community Renders</h3>
            <p className='text-xs text-slate-500'>Click any video to play or load its scene prompt</p>
          </div>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'>
          {recentClips.map((clip, index) => (
            <div
              key={clip.id || index}
              onClick={() => {
                setCurrentVideo(clip)
                if (clip.prompt) setPrompt(clip.prompt)
                setTimeout(() => {
                  if (videoRef.current) {
                    videoRef.current.play().catch(() => {})
                    setIsPlaying(true)
                  }
                }, 200)
              }}
              className='group bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-violet-300 hover:shadow-md transition-all cursor-pointer flex flex-col'
            >
              <div className='aspect-16/10 w-full bg-slate-900 overflow-hidden relative'>
                <img
                  src={clip.poster}
                  alt={clip.title}
                  className='w-full h-full object-cover group-hover:scale-105 transition duration-300 opacity-90'
                />
                <div className='absolute inset-0 flex items-center justify-center'>
                  <div className='w-10 h-10 rounded-full bg-black/60 group-hover:bg-violet-600 text-white flex items-center justify-center shadow-md transition-all group-hover:scale-110'>
                    <Play className='w-4 h-4 ml-0.5' />
                  </div>
                </div>
                <div className='absolute top-2 right-2 bg-slate-900/80 backdrop-blur-xs text-white text-[10px] px-2 py-0.5 rounded-full'>
                  {clip.duration || '5s'}
                </div>
              </div>
              <div className='p-3 flex-1 flex flex-col justify-between'>
                <p className='text-xs text-slate-700 line-clamp-2 font-medium'>
                  {clip.prompt}
                </p>
                <div className='flex items-center justify-between mt-2 pt-2 border-t border-slate-100 text-[11px] text-slate-400'>
                  <span>QuickAI Cinema</span>
                  <span className='text-violet-600 font-medium group-hover:underline'>Load Scene →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Video Modal */}
      {previewModal && currentVideo && (
        <div 
          className='fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4'
          onClick={() => setPreviewModal(false)}
        >
          <div 
            className='relative max-w-4xl w-full flex flex-col items-center'
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type='button'
              onClick={() => setPreviewModal(false)}
              className='absolute -top-10 right-0 p-1.5 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition'
            >
              <X className='w-5 h-5' />
            </button>
            <video
              src={currentVideo.videoUrl}
              autoPlay
              controls
              loop
              className='w-full max-h-[80vh] rounded-xl shadow-2xl bg-black'
            />
          </div>
        </div>
      )}

    </div>
  )
}

export default GenerateVideos
