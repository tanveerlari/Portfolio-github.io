import React, { useState } from 'react'
import { 
  Eraser, 
  Upload, 
  Download, 
  Image as ImageIcon, 
  RefreshCw, 
  Sliders, 
  Check, 
  Sparkles,
  Eye,
  Trash2
} from 'lucide-react'
import { assets } from '../assets/assets'

const SAMPLE_IMAGES = [
  { id: 'portrait', name: 'Portrait', url: assets.profile_img_1 },
  { id: 'product', name: 'Product', url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop' },
  { id: 'car', name: 'Vehicle', url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=600&auto=format&fit=crop' }
]

const BG_PRESETS = [
  { id: 'transparent', label: 'Transparent', value: 'transparent' },
  { id: 'white', label: 'White', value: '#FFFFFF' },
  { id: 'black', label: 'Dark', value: '#111827' },
  { id: 'blue', label: 'Studio Blue', value: '#2563EB' },
  { id: 'gradient', label: 'Warm Glow', value: 'linear-gradient(135deg, #FF6B6B 0%, #FFE66D 100%)' },
]

const RemoveBackground = () => {
  const [selectedImage, setSelectedImage] = useState(SAMPLE_IMAGES[0].url)
  const [processedImage, setProcessedImage] = useState(SAMPLE_IMAGES[0].url)
  const [isProcessing, setIsProcessing] = useState(false)
  const [viewMode, setViewMode] = useState('removed') // 'removed' | 'original'
  const [selectedBg, setSelectedBg] = useState('transparent')
  const [hasRemoved, setHasRemoved] = useState(true)

  // Handle local image file upload
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const imageUrl = URL.createObjectURL(file)
      setSelectedImage(imageUrl)
      setProcessedImage(imageUrl)
      setHasRemoved(false)
    }
  }

  // Simulate background removal AI processing
  const handleRemoveBackground = () => {
    if (!selectedImage || isProcessing) return
    setIsProcessing(true)

    setTimeout(() => {
      setProcessedImage(selectedImage)
      setHasRemoved(true)
      setIsProcessing(false)
      setViewMode('removed')
    }, 1500)
  }

  // Handle download
  const handleDownload = () => {
    if (!processedImage) return
    const link = document.createElement('a')
    link.href = processedImage
    link.download = `QuickAI-NoBG-${Date.now()}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className='h-full overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto text-slate-800'>
      
      {/* Page Header */}
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
        <div>
          <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold uppercase tracking-wider mb-2'>
            <Eraser className='w-3.5 h-3.5' /> AI Precision Eraser
          </div>
          <h1 className='text-2xl sm:text-3xl font-bold tracking-tight text-slate-900'>Background Removal</h1>
          <p className='text-sm text-slate-500 mt-1'>
            Automatically detect subjects and cutout crisp, transparent PNGs in seconds.
          </p>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-6'>
        
        {/* Left Column: Controls & Upload (5 cols) */}
        <div className='lg:col-span-5 bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6 flex flex-col justify-between'>
          <div className='space-y-6'>
            
            {/* Upload Zone */}
            <div>
              <label className='text-xs font-semibold text-slate-700 uppercase tracking-wide flex items-center gap-1.5 mb-2'>
                <Upload className='w-4 h-4 text-orange-500' /> Upload Image
              </label>
              
              <label className='relative border-2 border-dashed border-slate-300 hover:border-orange-500 rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer bg-slate-50/50 hover:bg-orange-50/20 transition group'>
                <input 
                  type='file' 
                  accept='image/*' 
                  onChange={handleFileUpload} 
                  className='hidden' 
                />
                <div className='w-12 h-12 rounded-full bg-white shadow-xs border border-slate-200 group-hover:scale-110 flex items-center justify-center text-orange-500 transition mb-3'>
                  <Upload className='w-5 h-5' />
                </div>
                <p className='text-sm font-medium text-slate-800'>
                  Click to upload or drag & drop
                </p>
                <p className='text-xs text-slate-400 mt-1'>
                  Supports PNG, JPG, WEBP up to 10MB
                </p>
              </label>
            </div>

            {/* Quick Sample Presets */}
            <div>
              <label className='text-xs font-semibold text-slate-700 uppercase tracking-wide flex items-center gap-1.5 mb-2.5'>
                <Sparkles className='w-4 h-4 text-orange-500' /> Or Try Sample Images
              </label>
              <div className='grid grid-cols-3 gap-2.5'>
                {SAMPLE_IMAGES.map((sample) => (
                  <button
                    key={sample.id}
                    type='button'
                    onClick={() => {
                      setSelectedImage(sample.url)
                      setProcessedImage(sample.url)
                      setHasRemoved(true)
                    }}
                    className={`relative rounded-xl overflow-hidden border p-1 transition flex flex-col items-center ${
                      selectedImage === sample.url 
                        ? 'border-orange-500 ring-2 ring-orange-500/20 shadow-xs' 
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <img src={sample.url} alt={sample.name} className='w-full h-14 object-cover rounded-lg' />
                    <span className='text-[11px] font-medium text-slate-600 mt-1'>{sample.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Background Backdrop Selector */}
            <div>
              <label className='text-xs font-semibold text-slate-700 uppercase tracking-wide flex items-center gap-1.5 mb-2.5'>
                <Sliders className='w-4 h-4 text-orange-500' /> Replace Background With
              </label>
              <div className='grid grid-cols-2 sm:grid-cols-3 gap-2'>
                {BG_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type='button'
                    onClick={() => setSelectedBg(preset.value)}
                    className={`flex items-center gap-2 p-2 rounded-xl border text-xs font-medium transition ${
                      selectedBg === preset.value
                        ? 'border-orange-500 bg-orange-50/50 text-orange-950 ring-1 ring-orange-500/20'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <div 
                      className={`w-4 h-4 rounded-full border border-slate-300 shrink-0 ${preset.id === 'transparent' ? 'bg-[conic-gradient(#cbd5e1_90deg,#f8fafc_90deg_180deg,#cbd5e1_180deg_270deg,#f8fafc_270deg)]' : ''}`}
                      style={preset.id !== 'transparent' ? { background: preset.value } : {}}
                    />
                    <span className='truncate'>{preset.label}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Action Button */}
          <div className='pt-4 border-t border-slate-100'>
            <button
              type='button'
              onClick={handleRemoveBackground}
              disabled={isProcessing || !selectedImage}
              className='w-full py-3.5 px-6 rounded-xl font-medium text-white text-sm bg-gradient-to-r from-[#F76C1C] to-[#F04A3C] hover:opacity-95 active:scale-[0.99] transition shadow-md shadow-orange-500/20 disabled:opacity-50 flex items-center justify-center gap-2'
            >
              {isProcessing ? (
                <>
                  <RefreshCw className='w-4 h-4 animate-spin' />
                  <span>Isolating Foreground Object...</span>
                </>
              ) : (
                <>
                  <Eraser className='w-4 h-4' />
                  <span>Remove Background Now</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Interactive Canvas & Result (7 cols) */}
        <div className='lg:col-span-7 bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between min-h-[480px]'>
          
          {/* Canvas Top Bar */}
          <div className='flex items-center justify-between pb-4 border-b border-slate-100'>
            <div className='flex items-center gap-2'>
              <div className='bg-slate-100 p-1 rounded-lg flex items-center text-xs font-medium text-slate-600'>
                <button
                  type='button'
                  onClick={() => setViewMode('removed')}
                  className={`px-3 py-1 rounded-md transition ${viewMode === 'removed' ? 'bg-white text-slate-900 shadow-2xs font-semibold' : 'hover:text-slate-900'}`}
                >
                  Cutout Output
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
                  <Download className='w-3.5 h-3.5' /> Download PNG
                </button>
              </div>
            )}
          </div>

          {/* Interactive Visual Canvas Area */}
          <div className='my-auto py-6 flex flex-col items-center justify-center'>
            {isProcessing ? (
              <div className='w-full max-w-md aspect-4/3 rounded-2xl bg-slate-100 border border-slate-200 flex flex-col items-center justify-center p-6 text-center space-y-3 relative overflow-hidden'>
                <div className='absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]' />
                <div className='w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center animate-bounce'>
                  <Eraser className='w-6 h-6' />
                </div>
                <p className='text-sm font-medium text-slate-700'>Erasing background contours...</p>
                <p className='text-xs text-slate-400'>Preserving hair strands and edge details</p>
              </div>
            ) : selectedImage ? (
              <div className='relative w-full max-w-md flex flex-col items-center'>
                <div 
                  className='w-full aspect-4/3 rounded-2xl overflow-hidden border border-slate-200 shadow-md flex items-center justify-center relative'
                  style={
                    viewMode === 'removed' && selectedBg !== 'transparent'
                      ? { background: selectedBg }
                      : {
                          backgroundImage: `conic-gradient(#e2e8f0 90deg, #f8fafc 90deg 180deg, #e2e8f0 180deg 270deg, #f8fafc 270deg)`,
                          backgroundSize: '24px 24px'
                        }
                  }
                >
                  <img
                    src={viewMode === 'removed' ? processedImage : selectedImage}
                    alt='Result'
                    className='max-h-full max-w-full object-contain drop-shadow-lg transition duration-300'
                  />
                  <div className='absolute top-3 left-3 bg-slate-900/70 backdrop-blur-xs text-white text-[11px] px-2.5 py-1 rounded-full font-medium'>
                    {viewMode === 'removed' ? 'Cutout Result' : 'Original Photo'}
                  </div>
                </div>

                {/* Subtext info */}
                <p className='text-xs text-slate-400 mt-3 flex items-center gap-1.5'>
                  <Check className='w-3.5 h-3.5 text-emerald-600' /> High-definition edge boundary preserved
                </p>
              </div>
            ) : (
              <div className='w-full max-w-md aspect-4/3 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-6 text-center text-slate-400'>
                <ImageIcon className='w-12 h-12 stroke-[1.2] mb-3 text-slate-300' />
                <p className='text-sm font-medium text-slate-600'>No image selected</p>
                <p className='text-xs text-slate-400 mt-1 max-w-[240px]'>
                  Upload a photo on the left to remove its background automatically.
                </p>
              </div>
            )}
          </div>

          {/* Footer Highlights */}
          <div className='pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between text-xs text-slate-500 gap-2'>
            <span>Formats: Transparent PNG, Custom Solid Backgrounds</span>
            <span className='text-orange-600 font-medium'>Zero quality degradation</span>
          </div>

        </div>

      </div>

    </div>
  )
}

export default RemoveBackground
