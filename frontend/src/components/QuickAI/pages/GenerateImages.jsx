import React, { useState } from 'react'
import { 
  Sparkles, 
  Image as ImageIcon, 
  Wand2, 
  Download, 
  Copy, 
  Check, 
  RefreshCw, 
  Maximize2, 
  Shuffle, 
  Layers,
  X
} from 'lucide-react'
import { dummyPublishedCreationData } from '../assets/assets'

const STYLES = [
  { id: 'realistic', name: 'Photorealistic', icon: '📸' },
  { id: 'anime', name: 'Anime / Manga', icon: '🎨' },
  { id: '3d', name: '3D Render', icon: '🧊' },
  { id: 'cyberpunk', name: 'Cyberpunk', icon: '⚡' },
  { id: 'cinematic', name: 'Cinematic Movie', icon: '🎬' },
  { id: 'fantasy', name: 'Fantasy Art', icon: '✨' },
]

const ASPECT_RATIOS = [
  { id: '1:1', label: 'Square', desc: '1:1', iconClass: 'w-4 h-4 rounded-xs border-2 border-current' },
  { id: '16:9', label: 'Landscape', desc: '16:9', iconClass: 'w-5 h-3 rounded-xs border-2 border-current' },
  { id: '9:16', label: 'Portrait', desc: '9:16', iconClass: 'w-3 h-5 rounded-xs border-2 border-current' },
]

const SAMPLE_PROMPTS = [
  'A neon-lit cyberpunk street in Tokyo with flying cars in rain',
  'A cute golden retriever puppy wearing astronaut suit on the moon, 3D render',
  'A mystical ancient temple carved inside a giant glowing crystal cave',
  'Cinematic portrait of a robotic warrior with emerald eyes and gold accents',
  'A cozy coffee shop in autumn with soft rain on the window, aesthetic vibes'
]

const GenerateImages = () => {
  const [prompt, setPrompt] = useState('')
  const [selectedStyle, setSelectedStyle] = useState(STYLES[0].id)
  const [selectedRatio, setSelectedRatio] = useState('1:1')
  const [isGenerating, setIsGenerating] = useState(false)
  const [copied, setCopied] = useState(false)
  const [currentImage, setCurrentImage] = useState(dummyPublishedCreationData[0]?.content || null)
  const [previewModal, setPreviewModal] = useState(false)
  const [recentCreations, setRecentCreations] = useState(dummyPublishedCreationData || [])

  // Random prompt picker
  const handleSurpriseMe = () => {
    const randomIndex = Math.floor(Math.random() * SAMPLE_PROMPTS.length)
    setPrompt(SAMPLE_PROMPTS[randomIndex])
  }

  // Generate handler (simulating fast production AI generation with mock switch)
  const handleGenerate = (e) => {
    e.preventDefault()
    if (!prompt.trim() || isGenerating) return

    setIsGenerating(true)

    // Simulate AI generation time
    setTimeout(() => {
      // Pick or rotate from available dummy images
      const sampleImg = dummyPublishedCreationData[Math.floor(Math.random() * dummyPublishedCreationData.length)]
      const newCreation = {
        id: Date.now(),
        prompt: prompt,
        content: sampleImg.content,
        style: selectedStyle,
        ratio: selectedRatio,
        created_at: new Date().toISOString()
      }

      setCurrentImage(newCreation.content)
      setRecentCreations(prev => [newCreation, ...prev])
      setIsGenerating(false)
    }, 1800)
  }

  // Copy prompt helper
  const handleCopyPrompt = () => {
    if (!prompt) return
    navigator.clipboard.writeText(prompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Download image helper
  const handleDownload = () => {
    if (!currentImage) return
    const link = document.createElement('a')
    link.href = currentImage
    link.download = `QuickAI-Generated-${Date.now()}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className='h-full overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto text-slate-800'>
      
      {/* Top Header */}
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
        <div>
          <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2'>
            <Wand2 className='w-3.5 h-3.5' /> AI Visual Studio
          </div>
          <h1 className='text-2xl sm:text-3xl font-bold tracking-tight text-slate-900'>Generate Images</h1>
          <p className='text-sm text-slate-500 mt-1'>
            Convert text descriptions into high-resolution artistic imagery using advanced AI models.
          </p>
        </div>

        <button
          type='button'
          onClick={handleSurpriseMe}
          className='inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 rounded-lg shadow-2xs transition-all'
        >
          <Shuffle className='w-3.5 h-3.5 text-primary' />
          Surprise Prompt
        </button>
      </div>

      {/* Main Grid: Control Panel (Left) & Preview Canvas (Right) */}
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-6'>
        
        {/* Left Column: Generator Form (7 cols on lg) */}
        <form onSubmit={handleGenerate} className='lg:col-span-7 bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-6'>
          <div className='space-y-6'>
            
            {/* Prompt Textarea */}
            <div>
              <div className='flex items-center justify-between mb-2'>
                <label className='text-xs font-semibold text-slate-700 uppercase tracking-wide flex items-center gap-1.5'>
                  <Sparkles className='w-4 h-4 text-emerald-600' /> Prompt
                </label>
                <span className='text-xs text-slate-400'>{prompt.length}/500</span>
              </div>
              <div className='relative'>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value.slice(0, 500))}
                  placeholder='Describe the image in detail... e.g. "A futuristic samurai meditating atop a neon mountain at sunset, highly detailed, 8k"'
                  rows={4}
                  required
                  className='w-full p-3.5 text-sm rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition resize-none placeholder:text-slate-400'
                />
              </div>

              {/* Quick Sample Tags */}
              <div className='flex items-center gap-2 mt-2.5 overflow-x-auto pb-1 no-scrollbar'>
                <span className='text-[11px] font-medium text-slate-400 shrink-0'>Try:</span>
                {SAMPLE_PROMPTS.slice(0, 3).map((sp, i) => (
                  <button
                    key={i}
                    type='button'
                    onClick={() => setPrompt(sp)}
                    className='text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-2.5 py-1 rounded-md shrink-0 truncate max-w-[200px] transition text-left'
                  >
                    {sp}
                  </button>
                ))}
              </div>
            </div>

            {/* Visual Style Selection */}
            <div>
              <label className='text-xs font-semibold text-slate-700 uppercase tracking-wide flex items-center gap-1.5 mb-2.5'>
                <Layers className='w-4 h-4 text-emerald-600' /> Artistic Style
              </label>
              <div className='grid grid-cols-2 sm:grid-cols-3 gap-2.5'>
                {STYLES.map((style) => {
                  const isActive = selectedStyle === style.id
                  return (
                    <button
                      key={style.id}
                      type='button'
                      onClick={() => setSelectedStyle(style.id)}
                      className={`flex items-center gap-2 p-2.5 rounded-xl border text-left transition-all ${
                        isActive
                          ? 'border-emerald-600 bg-emerald-50/60 text-emerald-950 font-medium ring-1 ring-emerald-500/30 shadow-2xs'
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

            {/* Aspect Ratio Selector */}
            <div>
              <label className='text-xs font-semibold text-slate-700 uppercase tracking-wide flex items-center gap-1.5 mb-2.5'>
                <ImageIcon className='w-4 h-4 text-emerald-600' /> Aspect Ratio
              </label>
              <div className='grid grid-cols-3 gap-3'>
                {ASPECT_RATIOS.map((ratio) => {
                  const isActive = selectedRatio === ratio.id
                  return (
                    <button
                      key={ratio.id}
                      type='button'
                      onClick={() => setSelectedRatio(ratio.id)}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                        isActive
                          ? 'border-emerald-600 bg-emerald-50/60 text-emerald-900 font-medium ring-1 ring-emerald-500/30 shadow-2xs'
                          : 'border-slate-200 hover:border-slate-300 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <div className={`mb-1.5 flex items-center justify-center ${ratio.iconClass}`} />
                      <span className='text-xs font-medium'>{ratio.label}</span>
                      <span className='text-[10px] text-slate-400'>{ratio.desc}</span>
                    </button>
                  )
                })}
              </div>
            </div>

          </div>

          {/* Action Button */}
          <div className='pt-4 border-t border-slate-100'>
            <button
              type='submit'
              disabled={isGenerating || !prompt.trim()}
              className='w-full py-3.5 px-6 rounded-xl font-medium text-white text-sm bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:opacity-95 active:scale-[0.99] transition-all shadow-md shadow-emerald-600/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2'
            >
              {isGenerating ? (
                <>
                  <RefreshCw className='w-4 h-4 animate-spin' />
                  <span>Synthesizing Image...</span>
                </>
              ) : (
                <>
                  <Wand2 className='w-4 h-4' />
                  <span>Generate Masterpiece</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Right Column: Canvas Showcase (5 cols on lg) */}
        <div className='lg:col-span-5 flex flex-col'>
          <div className='bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs flex-1 flex flex-col justify-between min-h-[460px]'>
            
            {/* Canvas Header */}
            <div className='flex items-center justify-between pb-4 border-b border-slate-100'>
              <h2 className='text-sm font-semibold text-slate-800 flex items-center gap-2'>
                <ImageIcon className='w-4 h-4 text-emerald-600' />
                Output Preview
              </h2>
              {currentImage && !isGenerating && (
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
                    title='Fullscreen View'
                    className='p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition'
                  >
                    <Maximize2 className='w-4 h-4' />
                  </button>
                  <button
                    type='button'
                    onClick={handleDownload}
                    title='Download Image'
                    className='p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition'
                  >
                    <Download className='w-4 h-4' />
                  </button>
                </div>
              )}
            </div>

            {/* Main Canvas Display Area */}
            <div className='my-auto py-4 flex flex-col items-center justify-center'>
              {isGenerating ? (
                <div className='w-full aspect-square max-w-sm rounded-xl bg-slate-100 border border-slate-200 flex flex-col items-center justify-center p-6 text-center space-y-3 relative overflow-hidden'>
                  <div className='absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]' />
                  <div className='w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center animate-bounce'>
                    <Sparkles className='w-6 h-6' />
                  </div>
                  <p className='text-sm font-medium text-slate-700'>Rendering your prompt...</p>
                  <p className='text-xs text-slate-400 max-w-[220px]'>
                    Applying lighting, materials, and stylistic depth
                  </p>
                </div>
              ) : currentImage ? (
                <div className='relative group w-full flex flex-col items-center'>
                  <div className='w-full max-w-sm aspect-square rounded-xl overflow-hidden border border-slate-200 shadow-md bg-slate-900 flex items-center justify-center'>
                    <img
                      src={currentImage}
                      alt='Generated Artwork'
                      className='w-full h-full object-cover transition duration-300 group-hover:scale-102'
                    />
                  </div>

                  {/* Quick Action Overlay Strip */}
                  <div className='mt-3 flex items-center justify-center gap-2'>
                    <button
                      type='button'
                      onClick={handleDownload}
                      className='inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-medium hover:bg-slate-800 transition shadow-xs'
                    >
                      <Download className='w-3.5 h-3.5' /> Download HD
                    </button>
                    <button
                      type='button'
                      onClick={handleGenerate}
                      disabled={isGenerating || !prompt}
                      className='inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 text-slate-700 rounded-lg text-xs font-medium hover:bg-slate-50 transition'
                    >
                      <RefreshCw className='w-3.5 h-3.5' /> Regenerate
                    </button>
                  </div>
                </div>
              ) : (
                <div className='w-full aspect-square max-w-sm rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-6 text-center text-slate-400'>
                  <ImageIcon className='w-12 h-12 stroke-[1.2] mb-3 text-slate-300' />
                  <p className='text-sm font-medium text-slate-600'>No image generated yet</p>
                  <p className='text-xs text-slate-400 mt-1 max-w-[240px]'>
                    Write your idea on the left and click Generate to see your concept come to life.
                  </p>
                </div>
              )}
            </div>

            {/* Canvas Footer Prompt Summary */}
            {prompt && (
              <div className='pt-3 border-t border-slate-100 text-xs text-slate-500 truncate'>
                <span className='font-semibold text-slate-600'>Active Prompt:</span> "{prompt}"
              </div>
            )}

          </div>
        </div>

      </div>

      {/* Showcase / Recent Inspirations */}
      <div className='pt-4'>
        <div className='flex items-center justify-between mb-4'>
          <div>
            <h3 className='text-base font-semibold text-slate-800'>Recent Visuals & Inspirations</h3>
            <p className='text-xs text-slate-500'>Click any card to inspect or use its prompt</p>
          </div>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'>
          {recentCreations.map((item, index) => (
            <div
              key={item.id || index}
              onClick={() => {
                setCurrentImage(item.content)
                if (item.prompt) setPrompt(item.prompt)
              }}
              className='group bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-emerald-300 hover:shadow-md transition-all cursor-pointer flex flex-col'
            >
              <div className='aspect-4/3 w-full bg-slate-100 overflow-hidden relative'>
                <img
                  src={item.content}
                  alt={item.prompt || 'Artwork'}
                  className='w-full h-full object-cover group-hover:scale-105 transition duration-300'
                />
                <div className='absolute top-2 right-2 bg-slate-900/70 backdrop-blur-xs text-white text-[10px] px-2 py-0.5 rounded-full'>
                  Image
                </div>
              </div>
              <div className='p-3 flex-1 flex flex-col justify-between'>
                <p className='text-xs text-slate-700 line-clamp-2 font-medium'>
                  {item.prompt || 'Generated artistic visual'}
                </p>
                <div className='flex items-center justify-between mt-2 pt-2 border-t border-slate-100 text-[11px] text-slate-400'>
                  <span>QuickAI Studio</span>
                  <span className='text-emerald-600 font-medium group-hover:underline'>Load Prompt →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Preview Lightbox Modal */}
      {previewModal && currentImage && (
        <div 
          className='fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4'
          onClick={() => setPreviewModal(false)}
        >
          <div 
            className='relative max-w-4xl max-h-[90vh] flex flex-col items-center'
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type='button'
              onClick={() => setPreviewModal(false)}
              className='absolute -top-10 right-0 p-1.5 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition'
            >
              <X className='w-5 h-5' />
            </button>
            <img
              src={currentImage}
              alt='Preview High Res'
              className='max-h-[80vh] w-auto rounded-lg shadow-2xl object-contain'
            />
            <div className='mt-3 flex items-center gap-3'>
              <button
                onClick={handleDownload}
                className='inline-flex items-center gap-2 px-4 py-2 bg-white text-slate-900 rounded-lg text-xs font-semibold hover:bg-slate-100 transition'
              >
                <Download className='w-4 h-4' /> Download Image
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default GenerateImages
