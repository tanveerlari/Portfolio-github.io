import React, { useState, useRef } from 'react'
import { 
  Scissors, 
  Upload, 
  Download, 
  RotateCcw, 
  Image as ImageIcon, 
  RefreshCw, 
  Sparkles,
  Sliders,
  Check,
  Eye,
  Eraser
} from 'lucide-react'

const SAMPLE_IMAGES = [
  { 
    id: 'beach', 
    name: 'Beach Scene', 
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop',
    target: 'Tourist clutter' 
  },
  { 
    id: 'street', 
    name: 'Urban Street', 
    url: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=800&auto=format&fit=crop',
    target: 'Signage & poles' 
  },
  { 
    id: 'room', 
    name: 'Interior Room', 
    url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop',
    target: 'Stray wires' 
  }
]

const RemoveObject = () => {
  const [selectedImage, setSelectedImage] = useState(SAMPLE_IMAGES[0].url)
  const [brushSize, setBrushSize] = useState(28)
  const [isProcessing, setIsProcessing] = useState(false)
  const [hasRemoved, setHasRemoved] = useState(false)
  const [viewMode, setViewMode] = useState('cleaned') // 'cleaned' | 'original'
  const [masks, setMasks] = useState([
    { x: 48, y: 55, r: 24 },
    { x: 52, y: 58, r: 20 }
  ]) // default sample highlighted mask marks

  // Local image file upload
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const imageUrl = URL.createObjectURL(file)
      setSelectedImage(imageUrl)
      setMasks([])
      setHasRemoved(false)
    }
  }

  // Simulated click to mask on canvas
  const handleCanvasClick = (e) => {
    if (isProcessing) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setMasks(prev => [...prev, { x, y, r: brushSize / 2 }])
    setHasRemoved(false)
  }

  // Simulate AI Inpainting / Object Removal
  const handleRemoveObject = () => {
    if (!selectedImage || isProcessing || masks.length === 0) return
    setIsProcessing(true)

    setTimeout(() => {
      setHasRemoved(true)
      setIsProcessing(false)
      setViewMode('cleaned')
    }, 1600)
  }

  // Clear mask
  const handleClearMask = () => {
    setMasks([])
    setHasRemoved(false)
  }

  // Download
  const handleDownload = () => {
    if (!selectedImage) return
    const link = document.createElement('a')
    link.href = selectedImage
    link.download = `QuickAI-Inpaint-${Date.now()}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className='h-full overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto text-slate-800'>
      
      {/* Header */}
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
        <div>
          <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold uppercase tracking-wider mb-2'>
            <Scissors className='w-3.5 h-3.5' /> AI Inpainting Studio
          </div>
          <h1 className='text-2xl sm:text-3xl font-bold tracking-tight text-slate-900'>Remove Unwanted Objects</h1>
          <p className='text-sm text-slate-500 mt-1'>
            Highlight unwanted people, text, wires, or photobombers and let AI fill in the background seamlessly.
          </p>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-6'>
        
        {/* Left Column: Upload & Brush Tools (5 cols) */}
        <div className='lg:col-span-5 bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6 flex flex-col justify-between'>
          <div className='space-y-6'>
            
            {/* Upload Zone */}
            <div>
              <label className='text-xs font-semibold text-slate-700 uppercase tracking-wide flex items-center gap-1.5 mb-2'>
                <Upload className='w-4 h-4 text-indigo-600' /> Upload Photo
              </label>
              
              <label className='border-2 border-dashed border-slate-300 hover:border-indigo-500 rounded-2xl p-5 flex flex-col items-center justify-center text-center cursor-pointer bg-slate-50/50 hover:bg-indigo-50/20 transition group'>
                <input 
                  type='file' 
                  accept='image/*' 
                  onChange={handleFileUpload} 
                  className='hidden' 
                />
                <div className='w-10 h-10 rounded-full bg-white shadow-xs border border-slate-200 group-hover:scale-110 flex items-center justify-center text-indigo-600 transition mb-2'>
                  <Upload className='w-4 h-4' />
                </div>
                <p className='text-xs font-medium text-slate-800'>
                  Click to browse image
                </p>
                <p className='text-[11px] text-slate-400 mt-0.5'>
                  Supports PNG, JPG, JPEG
                </p>
              </label>
            </div>

            {/* Quick Samples */}
            <div>
              <label className='text-xs font-semibold text-slate-700 uppercase tracking-wide flex items-center gap-1.5 mb-2'>
                <Sparkles className='w-4 h-4 text-indigo-600' /> Or Try Sample Scenes
              </label>
              <div className='grid grid-cols-3 gap-2.5'>
                {SAMPLE_IMAGES.map((sample) => (
                  <button
                    key={sample.id}
                    type='button'
                    onClick={() => {
                      setSelectedImage(sample.url)
                      setMasks([
                        { x: 50, y: 52, r: 24 }
                      ])
                      setHasRemoved(false)
                    }}
                    className={`rounded-xl overflow-hidden border p-1 text-left transition ${
                      selectedImage === sample.url 
                        ? 'border-indigo-600 ring-2 ring-indigo-500/20 shadow-xs' 
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <img src={sample.url} alt={sample.name} className='w-full h-14 object-cover rounded-lg' />
                    <span className='text-[11px] font-medium text-slate-700 block truncate mt-1'>{sample.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Brush Controls */}
            <div className='p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4'>
              <div className='flex items-center justify-between'>
                <label className='text-xs font-semibold text-slate-700 flex items-center gap-1.5'>
                  <Sliders className='w-3.5 h-3.5 text-indigo-600' /> Brush Size: {brushSize}px
                </label>
                <button
                  type='button'
                  onClick={handleClearMask}
                  disabled={masks.length === 0}
                  className='text-xs text-rose-600 hover:text-rose-700 font-medium disabled:opacity-40 flex items-center gap-1 transition'
                >
                  <RotateCcw className='w-3 h-3' /> Reset Mask
                </button>
              </div>

              <input 
                type='range' 
                min='10' 
                max='70' 
                value={brushSize} 
                onChange={(e) => setBrushSize(Number(e.target.value))}
                className='w-full accent-indigo-600 cursor-pointer'
              />

              <div className='flex items-center gap-2 text-xs text-slate-500'>
                <div 
                  className='rounded-full bg-indigo-500/40 border border-indigo-600 shrink-0 transition-all'
                  style={{ width: `${Math.min(brushSize, 32)}px`, height: `${Math.min(brushSize, 32)}px` }}
                />
                <span>Click directly on the image to paint over the object</span>
              </div>
            </div>

          </div>

          {/* Action Button */}
          <div className='pt-4 border-t border-slate-100'>
            <button
              type='button'
              onClick={handleRemoveObject}
              disabled={isProcessing || !selectedImage || masks.length === 0}
              className='w-full py-3.5 px-6 rounded-xl font-medium text-white text-sm bg-gradient-to-r from-[#5C6AF1] to-[#427DF5] hover:opacity-95 active:scale-[0.99] transition shadow-md shadow-indigo-500/20 disabled:opacity-50 flex items-center justify-center gap-2'
            >
              {isProcessing ? (
                <>
                  <RefreshCw className='w-4 h-4 animate-spin' />
                  <span>Synthesizing Texture & Inpainting...</span>
                </>
              ) : (
                <>
                  <Scissors className='w-4 h-4' />
                  <span>Remove Highlighted Object ({masks.length} marks)</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Interactive Canvas Showcase (7 cols) */}
        <div className='lg:col-span-7 bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between min-h-[480px]'>
          
          {/* Canvas Top Bar */}
          <div className='flex items-center justify-between pb-4 border-b border-slate-100'>
            <div className='flex items-center gap-2'>
              <div className='bg-slate-100 p-1 rounded-lg flex items-center text-xs font-medium text-slate-600'>
                <button
                  type='button'
                  onClick={() => setViewMode('cleaned')}
                  className={`px-3 py-1 rounded-md transition ${viewMode === 'cleaned' ? 'bg-white text-slate-900 shadow-2xs font-semibold' : 'hover:text-slate-900'}`}
                >
                  Clean Result
                </button>
                <button
                  type='button'
                  onClick={() => setViewMode('original')}
                  className={`px-3 py-1 rounded-md transition ${viewMode === 'original' ? 'bg-white text-slate-900 shadow-2xs font-semibold' : 'hover:text-slate-900'}`}
                >
                  Original Image
                </button>
              </div>
            </div>

            {hasRemoved && (
              <div className='flex items-center gap-2'>
                <button
                  type='button'
                  onClick={handleDownload}
                  className='inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-medium hover:bg-slate-800 transition shadow-2xs'
                >
                  <Download className='w-3.5 h-3.5' /> Download Clean Image
                </button>
              </div>
            )}
          </div>

          {/* Interactive Painting Canvas */}
          <div className='my-auto py-6 flex flex-col items-center justify-center'>
            {isProcessing ? (
              <div className='w-full max-w-lg aspect-16/10 rounded-2xl bg-slate-100 border border-slate-200 flex flex-col items-center justify-center p-6 text-center space-y-3 relative overflow-hidden'>
                <div className='absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]' />
                <div className='w-12 h-12 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center animate-bounce'>
                  <Scissors className='w-6 h-6' />
                </div>
                <p className='text-sm font-medium text-slate-700'>Inpainting surrounding pixels...</p>
                <p className='text-xs text-slate-400'>Reconstructing realistic background texture</p>
              </div>
            ) : selectedImage ? (
              <div className='relative w-full max-w-lg flex flex-col items-center select-none'>
                <div 
                  onClick={handleCanvasClick}
                  className='relative w-full aspect-16/10 rounded-2xl overflow-hidden border border-slate-200 shadow-md cursor-crosshair group'
                >
                  <img
                    src={selectedImage}
                    alt='Scene Canvas'
                    className={`w-full h-full object-cover pointer-events-none transition duration-300 ${
                      hasRemoved && viewMode === 'cleaned' ? 'filter-none' : ''
                    }`}
                  />

                  {/* Render interactive masks if not in cleaned mode or not removed */}
                  {(!hasRemoved || viewMode === 'original') && (
                    <div className='absolute inset-0 pointer-events-none'>
                      {masks.map((mask, idx) => (
                        <div
                          key={idx}
                          className='absolute rounded-full bg-rose-500/50 border border-rose-600 backdrop-blur-2xs transform -translate-x-1/2 -translate-y-1/2 shadow-xs'
                          style={{
                            left: `${mask.x}%`,
                            top: `${mask.y}%`,
                            width: `${mask.r * 2}px`,
                            height: `${mask.r * 2}px`,
                          }}
                        />
                      ))}
                    </div>
                  )}

                  <div className='absolute top-3 left-3 bg-slate-900/70 backdrop-blur-xs text-white text-[11px] px-2.5 py-1 rounded-full font-medium pointer-events-none'>
                    {hasRemoved && viewMode === 'cleaned' ? 'Object Removed' : 'Click to Paint Mask'}
                  </div>
                </div>

                <p className='text-xs text-slate-400 mt-3 flex items-center gap-1.5'>
                  {hasRemoved ? (
                    <>
                      <Check className='w-3.5 h-3.5 text-emerald-600' /> Object erased and background reconstructed
                    </>
                  ) : (
                    <>
                      <Sliders className='w-3.5 h-3.5 text-indigo-500' /> Tap any area on the image above to brush over unwanted objects
                    </>
                  )}
                </p>
              </div>
            ) : (
              <div className='w-full max-w-lg aspect-16/10 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-6 text-center text-slate-400'>
                <ImageIcon className='w-12 h-12 stroke-[1.2] mb-3 text-slate-300' />
                <p className='text-sm font-medium text-slate-600'>No image loaded</p>
              </div>
            )}
          </div>

          {/* Footer Highlights */}
          <div className='pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between text-xs text-slate-500 gap-2'>
            <span>Works great for: Photobombers, text, power lines & logos</span>
            <span className='text-indigo-600 font-medium'>Pixel-accurate inpainting</span>
          </div>

        </div>

      </div>

    </div>
  )
}

export default RemoveObject
