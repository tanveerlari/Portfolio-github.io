import React from 'react'
import {AiToolsData} from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import {useUser} from '@clerk/react'

const AiTools = () => {
    const navigate = useNavigate()
    const { user } = useUser()
  return (
    <div className='px-4 sm:px-20 xl:px-32 my-24'>
        {/* New Post Creation UI – place this component at the top */}
        <div className='mb-10'>
            {/* TODO: Insert your AI‑generated post creation component here */}
            {/* Example placeholder */}
            <h2 className='text-xl font-semibold text-slate-700'>Create New AI‑Generated Post</h2>
            <p className='text-gray-500'>Enter a prompt and let Vertex AI generate blog, image and video, then publish automatically.</p>
            {/* You can replace the below button with your actual form/component */}
            <button className='mt-4 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700'>Go to Post Creator</button>
        </div>
        {/* Existing tools grid – kept below the new post UI */}
        <div className='flex flex-wrap mt-10 justify-center'>
            {AiToolsData.map((tool, index) =>(
                <div key={index} className='p-8 m-4 max-w-xs rounded-lg bg-[#FDFDFE]
                shadow-lg border border-gray-100 hover:-translate-y-1 transition-all
                duration-300  cursor-pointer' onClick={() => user && navigate(tool.path)}>

                    <tool.Icon className='w-12 h-12 p-3 text-white rounded-xl' style=
                    {{background: `linear-gradient(to bottom, ${tool.bg.from},
                    ${tool.bg.to})`}} />
                    <h3 className='mt-6 mb-3 text-lg font-semibold'>{tool.title}</h3>
                    <p className='text-gray-400 text-sm max-w-[95%]'>{tool.description}</p>

                </div>

            ))}
        </div>
      
    </div>
  )
}

export default AiTools