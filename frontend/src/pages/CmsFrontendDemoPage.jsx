import { useEffect, useState } from 'react';
import CmsApp from '../components/CmsFrontend/app/page.jsx';

export default function CmsFrontendDemoPage() {
  const [mounted,setMounted]=useState(false);
  useEffect(()=>setMounted(true),[]);
  if(!mounted) return <div style={{minHeight:'100vh',background:'#0b0f0c'}} />;
  return <div className="cms-demo"><CmsApp /></div>;
}
