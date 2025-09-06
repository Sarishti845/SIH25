// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
import React from 'react';

// --- Mock Data ---
// The component now consistently shows the 'diseased' state as requested.
const mockData = {
  status: 'Diseased',
  plantType: 'Potato',
  infectionName: 'Late Blight',
  confidence: 92.5,
  action: 'Spraying Pesticides',
  imageUrl: 'https://placehold.co/1200x600/0f172a/e0e0e0?text=Live+Camera+Feed'
};


// --- CSS Styles ---
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

  *, *::before, *::after {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    background-color: #0f172a; 
  }

  .dashboard-container {
    background-color: #0f172a;
    background-image: radial-gradient(ellipse at top, #1e293b, #0f172a);
    min-height: 100vh;
    color: #e2e8f0;
    font-family: 'Inter', sans-serif;
    padding: 2rem;
  }

  @keyframes content-fade-in {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .dashboard-content {
    width: 100%;
    max-width: 90rem; /* Increased max-width for larger screens */
    margin: 0 auto;
    animation: content-fade-in 0.6s ease-out forwards;
  }

  .header {
    margin-bottom: 2rem; 
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .header-icon {
    width: 1.75rem;
    height: 1.75rem;
    color: #34d399;
  }

  .header-title {
    font-size: 1.5rem; 
    font-weight: 600; 
    color: #cbd5e1;
  }
  
  .camera-feed {
    border-radius: 1rem;
    position: relative;
    width: 100%;
    margin-bottom: 2rem;
    padding: 2px; /* Space for the gradient border */
  }

  .camera-feed::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: linear-gradient(45deg, rgba(56, 189, 248, 0.5), rgba(129, 140, 248, 0.5));
    animation: pulse-glow 3s infinite ease-in-out;
    z-index: 1;
  }

  @keyframes pulse-glow {
    0%, 100% {
      opacity: 0.5;
    }
    50% {
      opacity: 1;
    }
  }
  
  .camera-feed-inner {
    border-radius: 0.9rem; /* Slightly smaller than parent to show the border */
    overflow: hidden;
    position: relative;
    z-index: 2;
    box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.5), inset 0 0 15px rgba(0,0,0,0.3);
  }

  .camera-feed-inner::after {
    content: '● LIVE';
    position: absolute;
    top: 1rem;
    left: 1rem;
    background: rgba(0,0,0,0.6);
    color: #f87171;
    padding: 0.3rem 0.6rem;
    border-radius: 0.375rem;
    font-size: 0.75rem;
    font-weight: 700;
    animation: blink 1.5s infinite;
  }

  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.6; }
  }
  
  .camera-feed img {
    width: 100%;
    height: auto;
    object-fit: cover;
    display: block;
  }
  
  .cards-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem; 
  }

  .card {
    background-color: #1e293b;
    padding: 1.5rem;
    border-radius: 1rem; 
    border: 1px solid #334155;
    transition: all 0.3s ease-in-out;
    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
  }

  .card:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 30px rgba(0,0,0,0.25);
    border-color: #475569;
  }
  
  .card-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 1rem; 
    font-size: 0.875rem;
    color: #94a3b8;
  }
  
  .card-icon {
    height: 1.25rem; 
    width: 1.25rem; 
  }
  
  .status-text {
    font-size: 2.25rem; 
    font-weight: 700;
  }
  
  .info-list {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }

  .info-item {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .info-item-icon {
     width: 1.5rem;
     height: 1.5rem;
     color: #94a3b8;
  }

  .info-item-label {
    font-size: 0.875rem;
    color: #94a3b8;
  }
  
  .info-item-value {
    font-size: 1rem;
    font-weight: 500;
    color: #e2e8f0;
  }

  .confidence-bar-container {
    width: 100%;
    background-color: #334155;
    border-radius: 999px;
    height: 8px;
    margin-top: 0.25rem;
  }

  .confidence-bar {
    height: 100%;
    border-radius: 999px;
    transition: width 0.5s ease-in-out;
  }
  
  .system-action-text {
    font-size: 1.25rem;
    font-weight: 500;
    color: #7dd3fc;
  }

  .footer {
    text-align: center;
    margin-top: 2.5rem;
    color: #64748b;
    font-size: 0.875rem;
  }

  /* Responsive styles */
  @media (min-width: 768px) {
    .cards-grid {
      grid-template-columns: 1fr 1.5fr 1fr;
    }
  }

  @media (min-width: 1024px) {
     .dashboard-container {
        padding: 2.5rem;
     }
  }
`;

// --- SVG Icons ---
const HeaderIcon = () => (
  <svg className="header-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-5.5-4-4.5 2.5-5.5 4-3 3.5-3 5.5a7 7 0 0 0 7 7z"/><path d="M12 15-3.5 3.5"/></svg>
);
const StatusIcon = () => (
    <svg className="card-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m12 14-1-4 1-4"/><path d="M12 18h.01"/></svg>
);
const PlantIcon = () => (
    <svg className="info-item-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M14 20c-5.5-2.5-.8-6.4-3-10"/><path d="M12 10V4"/><path d="M7 4h10"/></svg>
);
const InfectionIcon = () => (
    <svg className="info-item-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 7v7"/><path d="M8 8c.5-.5 1.2-.8 2-.8s1.5.3 2 .8"/></svg>
);
const ConfidenceIcon = () => (
    <svg className="info-item-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M12 18a.94.94 0 0 0-.94.94v0a.94.94 0 0 0 1.88 0v0A.94.94 0 0 0 12 18Z"/><path d="M12 15a4 4 0 0 0-4 4"/><path d="M12 11V9a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v2"/></svg>
);
const ActionIcon = () => (
    <svg className="card-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m13.2 2.2 4.6 4.6"/><path d="M11 6V4a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v1"/><path d="m14 8 1.9-1.9c.9-.9 2.5-.9 3.4 0l.6.6c.9.9.9 2.5 0 3.4L18 12"/><path d="M12.7 18.7a2.5 2.5 0 1 1-5-2.6l4.6-4.6.4.4-4.6 4.6a2.5 2.5 0 0 1 2.6 5Z"/><path d="M16 14v6"/><path d="M19 17h3"/></svg>
);

// --- Main Dashboard Component ---
export default function App() {
  const data = mockData;
  const statusColor = data.status === 'Healthy' ? '#34d399' : '#f87171';
  const confidenceColor = data.confidence > 90 ? '#34d399' : data.confidence > 70 ? '#facc15' : '#f87171';

  return (
    <>
      <style>{styles}</style>
      <div className="dashboard-container">
        <div className="dashboard-content">
          <header className="header">
            <HeaderIcon />
            <h1 className="header-title">Intelligent Pesticide Sprinkler</h1>
          </header>

          <div className="camera-feed">
             <div className="camera-feed-inner">
                <img 
                  src={data.imageUrl} 
                  alt="Live camera feed" 
                />
             </div>
          </div>

          <div className="cards-grid">
            
            {/* Status Card */}
            <div className="card">
              <div className="card-header">
                <StatusIcon />
                <span>Overall Status</span>
              </div>
              <p className="status-text" style={{ color: statusColor }}>{data.status}</p>
            </div>

            {/* Plant Info Card */}
            <div className="card">
              <div className="card-header">
                <PlantIcon />
                <span>Plant Information</span>
              </div>
              <div className="info-list">
                 <div className="info-item">
                    <PlantIcon />
                    <div>
                        <div className="info-item-label">Plant Type</div>
                        <div className="info-item-value">{data.plantType}</div>
                    </div>
                 </div>
                 <div className="info-item">
                    <InfectionIcon />
                    <div>
                        <div className="info-item-label">Infection</div>
                        <div className="info-item-value">{data.infectionName}</div>
                    </div>
                 </div>
                 <div className="info-item">
                    <ConfidenceIcon />
                    <div>
                        <div className="info-item-label">Confidence</div>
                        <div className="info-item-value">{data.confidence}%</div>
                        <div className="confidence-bar-container">
                            <div className="confidence-bar" style={{width: `${data.confidence}%`, backgroundColor: confidenceColor}}></div>
                        </div>
                    </div>
                 </div>
              </div>
            </div>

            {/* Action Info Card */}
            <div className="card">
              <div className="card-header">
                <ActionIcon />
                <span>System Action</span>
              </div>
               <p className="system-action-text">{data.action}</p>
            </div>

          </div>
          <footer className="footer">
            IoT + ML Dashboard Interface
          </footer>
        </div>
      </div>
    </>
  );
}

