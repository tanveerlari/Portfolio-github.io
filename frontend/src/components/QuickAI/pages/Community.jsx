import React, { useState } from 'react'
import { 
  Users, 
  Search, 
  Heart, 
  Copy, 
  Check, 
  Share2, 
  Sparkles, 
  Image as ImageIcon, 
  FileText, 
  Hash, 
  X,
  ExternalLink
} from 'lucide-react'
import { dummyPublishedCreationData, dummyCreationData, assets } from '../assets/assets'
import Markdown from 'react-markdown'

// Unified initial community creations
const INITIAL_POSTS = [
  ...dummyPublishedCreationData.map(item => ({
    ...item,
    authorName: item.user_id === 'user_2yMX02PRbyMtQK6PebpjnxvRNIA' ? 'Tanveer A.' : 'Elena Rostova',
    authorAvatar: assets.profile_img_1,
    likesCount: item.likes.length || 14
  })),
  ...dummyCreationData.map(item => ({
    ...item,
    authorName: 'Alex Rivers',
    authorAvatar: assets.profile_img_1,
    likesCount: 9,
    publish: true
  }))
]

const TABS = [
  { id: 'all', label: 'All Creations', icon: Sparkles },
  { id: 'image', label: 'Visual Art', icon: ImageIcon },
  { id: 'article', label: 'Articles', icon: FileText },
  { id: 'blog-title', label: 'Headlines', icon: Hash },
]

const Community = () => {
  const [activeTab, setActiveTab] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [posts, setPosts] = useState(INITIAL_POSTS)
  const [likedMap, setLikedMap] = useState({})
  const [selectedPost, setSelectedPost] = useState(null)
  const [copiedId, setCopiedId] = useState(null)

  // Like toggle handler
  const handleLike = (id, e) => {
    e.stopPropagation()
    setLikedMap(prev => {
      const isLiked = !prev[id]
      setPosts(currentPosts => 
        currentPosts.map(p => 
          p.id === id ? { ...p, likesCount: p.likesCount + (isLiked ? 1 : -1) } : p
        )
      )
      return { ...prev, [id]: isLiked }
    })
  }

  // Copy content or prompt
  const handleCopy = (id, text, e) => {
    e?.stopPropagation()
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  // Filter posts
  const filteredPosts = posts.filter(post => {
    const matchesTab = activeTab === 'all' || post.type === activeTab
    const matchesSearch = 
      post.prompt?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.authorName?.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesTab && matchesSearch
  })

  return (
    <div className='h-full overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto text-slate-800'>
      
      {/* Community Header */}
      <div className='flex flex-col md:flex-row md:items-center justify-between gap-4'>
        <div>
          <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-semibold uppercase tracking-wider mb-2'>
            <Users className='w-3.5 h-3.5' /> Community Showcase
          </div>
          <h1 className='text-2xl sm:text-3xl font-bold tracking-tight text-slate-900'>Creator Inspiration Hub</h1>
          <p className='text-sm text-slate-500 mt-1'>
            Explore real prompts, visuals, and articles crafted by creators using QuickAI.
          </p>
        </div>

        {/* Search input */}
        <div className='relative w-full md:w-72'>
          <Search className='w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2' />
          <input
            type='text'
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder='Search prompts, keywords...'
            className='w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition'
          />
        </div>
      </div>

      {/* Tabs Filter Bar */}
      <div className='flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar border-b border-slate-200'>
        {TABS.map(tab => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition -mb-[2px] shrink-0 ${
                isActive
                  ? 'border-purple-600 text-purple-700 font-bold'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className='w-3.5 h-3.5' />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Feed Cards Grid */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
        {filteredPosts.map((post) => {
          const isLiked = likedMap[post.id]
          const isImage = post.type === 'image'

          return (
            <div
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className='group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-purple-300 hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col justify-between'
            >
              {/* Card Media / Content Body */}
              <div>
                {isImage ? (
                  <div className='aspect-4/3 w-full bg-slate-100 overflow-hidden relative'>
                    <img
                      src={post.content}
                      alt={post.prompt}
                      className='w-full h-full object-cover group-hover:scale-104 transition duration-300'
                    />
                    <div className='absolute top-3 right-3 bg-slate-900/75 backdrop-blur-xs text-white text-[10px] font-semibold px-2.5 py-1 rounded-full'>
                      Art
                    </div>
                  </div>
                ) : (
                  <div className='p-5 bg-gradient-to-br from-slate-50 to-purple-50/30 border-b border-slate-100 min-h-[140px]'>
                    <div className='inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-purple-700 text-[10px] font-semibold mb-3'>
                      {post.type === 'article' ? <FileText className='w-3 h-3' /> : <Hash className='w-3 h-3' />}
                      {post.type === 'article' ? 'Long-form Article' : 'Blog Headline'}
                    </div>
                    <p className='text-xs font-medium text-slate-700 line-clamp-4 leading-relaxed'>
                      {post.content}
                    </p>
                  </div>
                )}

                {/* Prompt Details */}
                <div className='p-4'>
                  <p className='text-xs font-semibold text-slate-800 line-clamp-2'>
                    "{post.prompt}"
                  </p>
                </div>
              </div>

              {/* Card Footer: Creator info + Like & Copy Actions */}
              <div className='p-4 pt-2 border-t border-slate-100 flex items-center justify-between'>
                <div className='flex items-center gap-2'>
                  <img
                    src={post.authorAvatar}
                    alt={post.authorName}
                    className='w-6 h-6 rounded-full object-cover'
                  />
                  <span className='text-xs font-medium text-slate-600 truncate max-w-[100px]'>
                    {post.authorName}
                  </span>
                </div>

                <div className='flex items-center gap-1'>
                  <button
                    type='button'
                    onClick={(e) => handleCopy(post.id, post.prompt, e)}
                    title='Copy Prompt'
                    className='p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition'
                  >
                    {copiedId === post.id ? <Check className='w-3.5 h-3.5 text-emerald-600' /> : <Copy className='w-3.5 h-3.5' />}
                  </button>

                  <button
                    type='button'
                    onClick={(e) => handleLike(post.id, e)}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                      isLiked 
                        ? 'text-rose-600 bg-rose-50 font-bold' 
                        : 'text-slate-500 hover:text-rose-600 hover:bg-slate-100'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-rose-600' : ''}`} />
                    <span>{post.likesCount}</span>
                  </button>
                </div>
              </div>

            </div>
          )
        })}
      </div>

      {/* Inspect Modal / Lightbox */}
      {selectedPost && (
        <div 
          className='fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4'
          onClick={() => setSelectedPost(null)}
        >
          <div 
            className='bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl relative'
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className='p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between'>
              <div className='flex items-center gap-2.5'>
                <img
                  src={selectedPost.authorAvatar}
                  alt={selectedPost.authorName}
                  className='w-8 h-8 rounded-full object-cover'
                />
                <div>
                  <h3 className='text-sm font-semibold text-slate-900'>{selectedPost.authorName}</h3>
                  <span className='text-[11px] text-slate-400'>Published creation</span>
                </div>
              </div>

              <button
                type='button'
                onClick={() => setSelectedPost(null)}
                className='p-1.5 text-slate-400 hover:text-slate-800 rounded-lg hover:bg-slate-100 transition'
              >
                <X className='w-5 h-5' />
              </button>
            </div>

            {/* Modal Content */}
            <div className='p-5 sm:p-6 overflow-y-auto space-y-4'>
              {selectedPost.type === 'image' ? (
                <div className='w-full rounded-xl overflow-hidden bg-slate-900 flex items-center justify-center'>
                  <img
                    src={selectedPost.content}
                    alt={selectedPost.prompt}
                    className='max-h-[55vh] w-auto object-contain'
                  />
                </div>
              ) : (
                <div className='prose max-w-none text-xs sm:text-sm text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-200'>
                  <Markdown>{selectedPost.content}</Markdown>
                </div>
              )}

              {/* Prompt box */}
              <div className='p-3.5 rounded-xl bg-purple-50/50 border border-purple-100 space-y-1.5'>
                <span className='text-[10px] font-bold text-purple-700 uppercase tracking-wider block'>
                  Original Prompt
                </span>
                <p className='text-xs text-slate-700 font-medium'>
                  {selectedPost.prompt}
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className='p-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/50'>
              <button
                type='button'
                onClick={(e) => handleLike(selectedPost.id, e)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium border transition ${
                  likedMap[selectedPost.id]
                    ? 'border-rose-300 bg-rose-50 text-rose-600 font-bold'
                    : 'border-slate-200 bg-white hover:bg-slate-100 text-slate-700'
                }`}
              >
                <Heart className={`w-4 h-4 ${likedMap[selectedPost.id] ? 'fill-rose-600' : ''}`} />
                <span>{selectedPost.likesCount} Likes</span>
              </button>

              <button
                type='button'
                onClick={(e) => handleCopy(selectedPost.id, selectedPost.content || selectedPost.prompt, e)}
                className='inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-medium hover:bg-slate-800 transition'
              >
                {copiedId === selectedPost.id ? <Check className='w-3.5 h-3.5 text-emerald-400' /> : <Copy className='w-3.5 h-3.5' />}
                {copiedId === selectedPost.id ? 'Copied Content' : 'Copy Content'}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  )
}

export default Community
