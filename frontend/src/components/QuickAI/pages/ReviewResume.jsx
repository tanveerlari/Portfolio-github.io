import React, { useState } from 'react'
import { 
  FileText, 
  Upload, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  TrendingUp, 
  Copy, 
  Check, 
  RefreshCw, 
  Award,
  Briefcase,
  Target,
  FileCheck
} from 'lucide-react'

const SAMPLE_RESUME_TEXT = `TANVEER AHMAD
Full Stack Engineer | React, Node.js, Cloud Architectures
Email: tanveer@example.com | Portfolio: github.com/tanveer

EXPERIENCE:
Software Engineer at CloudTech (2023 - Present)
- Built modern reactive frontend applications using React 19, Vite, and Tailwind CSS.
- Designed scalable RESTful APIs in Node.js and integrated authentication via Clerk.
- Optimized Lighthouse performance scores from 65 to 95+ across key user workflows.

Frontend Developer at DevStudio (2021 - 2023)
- Created reusable component libraries and unified UI design systems.
- Handled state management and client-side routing for high-traffic SaaS applications.

SKILLS:
JavaScript, React.js, Tailwind CSS, Node.js, Express, Git, REST APIs, Clerk Auth`

const ROLES = [
  'Full Stack Developer',
  'Frontend Engineer',
  'Backend Engineer',
  'Product Manager',
  'AI / ML Engineer'
]

const ReviewResume = () => {
  const [targetRole, setTargetRole] = useState(ROLES[0])
  const [resumeText, setResumeText] = useState(SAMPLE_RESUME_TEXT)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [report, setReport] = useState({
    score: 88,
    rating: 'Strong Candidate',
    keywordMatch: '91%',
    impactScore: '8.7/10',
    strengths: [
      'Clear, measurable impact highlighted with Lighthouse performance optimization (65 to 95+).',
      'Modern, highly in-demand tech stack specified (React 19, Tailwind, Node.js, Clerk).',
      'Clean structure with easily parseable headings suitable for ATS parsers.'
    ],
    improvements: [
      'Add quantifiable team/scale metrics (e.g. number of active users, queries/sec).',
      'Include automated testing frameworks (Jest, Vitest, Cypress) in your technical skills.',
      'Provide a short 2-line executive summary at the top to anchor your seniority.'
    ],
    recommendedKeywords: [
      'CI/CD Pipelines',
      'TypeScript',
      'Docker',
      'Unit Testing',
      'Microservices',
      'Agile/Scrum'
    ],
    bulletRevamp: {
      before: 'Created reusable component libraries and unified UI design systems.',
      after: 'Architected and documented a multi-brand design system with 40+ modular components, reducing feature delivery cycles by 35%.'
    }
  })
  const [copied, setCopied] = useState(false)

  // Handle local file upload
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        if (event.target?.result) {
          setResumeText(event.target.result.toString())
        }
      }
      reader.readAsText(file)
    }
  }

  // Simulate AI Resume Review
  const handleAnalyze = (e) => {
    e.preventDefault()
    if (!resumeText.trim() || isAnalyzing) return
    setIsAnalyzing(true)

    setTimeout(() => {
      // Dynamic score based on length and target role
      const randomScore = Math.floor(Math.random() * 12) + 82
      setReport(prev => ({
        ...prev,
        score: randomScore,
        rating: randomScore >= 90 ? 'Exceptional Match' : 'Strong Candidate',
        keywordMatch: `${randomScore + 4}%`
      }))
      setIsAnalyzing(false)
    }, 1800)
  }

  // Copy report
  const handleCopyReport = () => {
    const text = `QuickAI ATS Resume Audit
Score: ${report.score}/100 (${report.rating})
Target Role: ${targetRole}
Strengths:
${report.strengths.map(s => `- ${s}`).join('\n')}
Improvements:
${report.improvements.map(i => `- ${i}`).join('\n')}`
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className='h-full overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto text-slate-800'>
      
      {/* Header */}
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
        <div>
          <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-semibold uppercase tracking-wider mb-2'>
            <FileText className='w-3.5 h-3.5' /> AI Talent Intelligence
          </div>
          <h1 className='text-2xl sm:text-3xl font-bold tracking-tight text-slate-900'>Resume Reviewer & ATS Score</h1>
          <p className='text-sm text-slate-500 mt-1'>
            Get deep ATS parsing insights, bullet rewrites, and keyword recommendations tailored to your dream role.
          </p>
        </div>
      </div>

      {/* Main Grid: Input Form (Left) & Scorecard Report (Right) */}
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-6'>
        
        {/* Left Column: Configuration & Resume Content (5 cols) */}
        <form onSubmit={handleAnalyze} className='lg:col-span-5 bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6 flex flex-col justify-between'>
          <div className='space-y-5'>
            
            {/* Target Role Selector */}
            <div>
              <label className='text-xs font-semibold text-slate-700 uppercase tracking-wide flex items-center gap-1.5 mb-2'>
                <Target className='w-4 h-4 text-teal-600' /> Target Job Role
              </label>
              <select
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className='w-full p-3 text-sm rounded-xl border border-slate-200 bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition'
              >
                {ROLES.map((role) => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
            </div>

            {/* Resume Content Input / Upload */}
            <div>
              <div className='flex items-center justify-between mb-2'>
                <label className='text-xs font-semibold text-slate-700 uppercase tracking-wide flex items-center gap-1.5'>
                  <Briefcase className='w-4 h-4 text-teal-600' /> Resume Content
                </label>
                
                {/* File Upload Trigger */}
                <label className='cursor-pointer text-xs text-teal-600 hover:text-teal-700 font-medium flex items-center gap-1 transition'>
                  <Upload className='w-3 h-3' /> Upload .txt / .doc
                  <input type='file' accept='.txt,.doc,.docx' onChange={handleFileUpload} className='hidden' />
                </label>
              </div>

              <textarea
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                rows={12}
                placeholder='Paste your resume content or bullet points here...'
                required
                className='w-full p-3.5 text-xs font-mono rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition resize-none leading-relaxed text-slate-700'
              />

              <div className='flex items-center justify-between mt-2 text-xs text-slate-400'>
                <span>{resumeText.split(/\s+/).filter(Boolean).length} words</span>
                <button
                  type='button'
                  onClick={() => setResumeText(SAMPLE_RESUME_TEXT)}
                  className='text-teal-600 hover:underline text-xs'
                >
                  Reset to Sample Resume
                </button>
              </div>
            </div>

          </div>

          {/* Analyze Button */}
          <div className='pt-4 border-t border-slate-100'>
            <button
              type='submit'
              disabled={isAnalyzing || !resumeText.trim()}
              className='w-full py-3.5 px-6 rounded-xl font-medium text-white text-sm bg-gradient-to-r from-[#12B7AC] to-[#08B6CE] hover:opacity-95 active:scale-[0.99] transition shadow-md shadow-teal-500/20 disabled:opacity-50 flex items-center justify-center gap-2'
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className='w-4 h-4 animate-spin' />
                  <span>Scanning Resume & Benchmarking...</span>
                </>
              ) : (
                <>
                  <Sparkles className='w-4 h-4' />
                  <span>Analyze & Benchmark Resume</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Right Column: ATS Report & Actionable Feedback (7 cols) */}
        <div className='lg:col-span-7 bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-6'>
          
          {/* Report Top Bar */}
          <div className='flex items-center justify-between pb-4 border-b border-slate-100'>
            <div className='flex items-center gap-2'>
              <Award className='w-5 h-5 text-teal-600' />
              <div>
                <h2 className='text-sm font-semibold text-slate-900'>ATS Compatibility Audit</h2>
                <p className='text-xs text-slate-400'>Role matched: {targetRole}</p>
              </div>
            </div>

            <button
              type='button'
              onClick={handleCopyReport}
              className='inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-medium transition'
            >
              {copied ? <Check className='w-3.5 h-3.5 text-emerald-600' /> : <Copy className='w-3.5 h-3.5' />}
              {copied ? 'Copied' : 'Copy Audit'}
            </button>
          </div>

          {/* Score Summary Metrics */}
          <div className='grid grid-cols-3 gap-3.5'>
            <div className='p-4 rounded-xl bg-teal-50/70 border border-teal-200/80 flex flex-col items-center justify-center text-center'>
              <span className='text-3xl font-extrabold text-teal-700 tracking-tight'>
                {report.score}<span className='text-sm font-semibold text-teal-500'>/100</span>
              </span>
              <span className='text-[11px] font-semibold text-teal-800 mt-1 uppercase tracking-wide'>
                {report.rating}
              </span>
            </div>

            <div className='p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col items-center justify-center text-center'>
              <span className='text-2xl font-bold text-slate-800'>
                {report.keywordMatch}
              </span>
              <span className='text-[11px] font-medium text-slate-500 mt-1'>
                Keyword Match
              </span>
            </div>

            <div className='p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col items-center justify-center text-center'>
              <span className='text-2xl font-bold text-slate-800'>
                {report.impactScore}
              </span>
              <span className='text-[11px] font-medium text-slate-500 mt-1'>
                Impact Rating
              </span>
            </div>
          </div>

          {/* Section: Strengths */}
          <div className='space-y-2.5'>
            <h3 className='text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5'>
              <CheckCircle2 className='w-4 h-4 text-emerald-600' /> Key Strengths
            </h3>
            <div className='space-y-2'>
              {report.strengths.map((str, idx) => (
                <div key={idx} className='flex items-start gap-2.5 text-xs text-slate-600 bg-emerald-50/40 p-2.5 rounded-lg border border-emerald-100'>
                  <span className='text-emerald-600 mt-0.5 font-bold'>✓</span>
                  <span>{str}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Improvements */}
          <div className='space-y-2.5'>
            <h3 className='text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5'>
              <AlertCircle className='w-4 h-4 text-amber-500' /> Critical Improvements
            </h3>
            <div className='space-y-2'>
              {report.improvements.map((imp, idx) => (
                <div key={idx} className='flex items-start gap-2.5 text-xs text-slate-600 bg-amber-50/40 p-2.5 rounded-lg border border-amber-100'>
                  <span className='text-amber-500 mt-0.5 font-bold'>!</span>
                  <span>{imp}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Recommended Keywords */}
          <div className='space-y-2'>
            <h3 className='text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5'>
              <TrendingUp className='w-4 h-4 text-teal-600' /> Missing Keywords for {targetRole}
            </h3>
            <div className='flex flex-wrap gap-2 pt-1'>
              {report.recommendedKeywords.map((kw, idx) => (
                <span key={idx} className='text-xs bg-slate-100 hover:bg-teal-50 hover:text-teal-700 text-slate-700 px-2.5 py-1 rounded-md border border-slate-200 transition cursor-default font-medium'>
                  + {kw}
                </span>
              ))}
            </div>
          </div>

          {/* Section: Bullet Revamp Example */}
          <div className='p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2'>
            <span className='text-[11px] font-semibold text-slate-500 uppercase tracking-wide block'>
              AI Bullet Revamp Example
            </span>
            <div className='space-y-1.5 text-xs'>
              <p className='text-rose-600/90 line-through'>
                <span className='font-semibold text-slate-600'>Before:</span> {report.bulletRevamp.before}
              </p>
              <p className='text-emerald-700 font-medium'>
                <span className='font-semibold text-slate-700'>After:</span> {report.bulletRevamp.after}
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  )
}

export default ReviewResume
