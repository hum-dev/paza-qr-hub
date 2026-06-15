"use client";

import { useState } from "react";

export default function QRHubPage() {
  // Replace this with your actual deployed URL once hosted (e.g., https://paza.yourdomain.com)
  const [deployedUrl, setDeployedUrl] = useState(() =>
    typeof window !== "undefined" ? window.location.href : "https://aka.ms/geckoplaybooks"
  );
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  const links = [
    { title: "Paza AI", url: "https://aka.ms/Paza", desc: "Core AI platform access" },
    { title: "Atlas Playbook", url: "https://aka.ms/AtlasPlaybook", desc: "Frameworks and strategy" },
    { title: "Vibhasha", url: "https://aka.ms/Vibhasha", desc: "Localization and language tools" },
    { title: "All Gecko Playbooks", url: "https://aka.ms/geckoplaybooks", desc: "Master repository" },
    { title: "Paza Models & PazaBench", url: "https://aka.ms/pazacollection", desc: "Model collection hub" },
    { title: "PazaBench", url: "https://aka.ms/pazabench", desc: "Benchmarking and evaluation tools" },
  ];

  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(deployedUrl)}`;

  const downloadQR = async () => {
    try {
      const response = await fetch(qrImageUrl);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = "paza-hub-qr-code.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Failed to download QR code:", error);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-start antialiased selection:bg-blue-500/30 selection:text-blue-200">
      
      {/* Admin Floating Toggle Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsAdminOpen(!isAdminOpen)}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-medium rounded-full shadow-lg shadow-blue-600/20 transition-all cursor-pointer text-sm"
        >
          {isAdminOpen ? "✕ Close Tools" : "⚙️ QR Toolkit"}
        </button>
      </div>

      <div className="w-full max-w-5xl px-4 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Admin QR Generator Dashboard (Only visible when toggled) */}
        {isAdminOpen && (
          <section className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-200 w-full mx-auto max-w-md lg:max-w-none">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <span>QR Code Toolkit</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Point this QR code to where this landing page is hosted.
              </p>
            </div>

            {/* URL Input */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Destination URL</label>
              <input
                type="url"
                value={deployedUrl}
                onChange={(e) => setDeployedUrl(e.target.value)}
                placeholder="https://your-domain.com"
                className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-slate-200 transition-colors"
              />
            </div>

            {/* QR Visualized */}
            <div className="flex flex-col items-center justify-center p-6 bg-slate-950 border border-slate-800/60 rounded-2xl space-y-4">
              <div className="bg-white p-3 rounded-xl shadow-inner shadow-black/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={qrImageUrl} 
                  alt="Generated QR Code" 
                  className="w-44 h-44 aspect-square"
                />
              </div>
              <p className="text-2xs text-center text-slate-500 font-mono break-all px-2 max-w-xs">
                {deployedUrl}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={downloadQR}
                className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-colors cursor-pointer text-center"
              >
                Download PNG
              </button>
              <button
                onClick={() => navigator.clipboard.writeText(deployedUrl)}
                className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-colors cursor-pointer text-center"
              >
                Copy Link
              </button>
            </div>
          </section>
        )}

        {/* RIGHT COLUMN: The Public Facing Link Tree Hub */}
        <section className={`transition-all duration-300 ${isAdminOpen ? 'lg:col-span-7' : 'lg:col-span-8 lg:col-start-3'} w-full max-w-md mx-auto`}>
          <div className="space-y-8">
            
            {/* Header branding */}
            <div className="text-center space-y-3">
              <div className="h-16 w-16 bg-gradient-to-tr from-blue-600 to-indigo-500 text-white rounded-2xl mx-auto flex items-center justify-center text-2xl font-black shadow-lg shadow-blue-500/20 rotate-3">
                PZ
              </div>
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight text-white">
                  Paza AI Resource Hub
                </h1>
                <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                  Quick access to playbooks, benchmarking matrices, and core frameworks.
                </p>
              </div>
            </div>

            {/* The Links Map */}
            <div className="space-y-3">
              {links.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full group outline-none focus:ring-2 focus:ring-blue-500 rounded-2xl transition-all"
                >
                  <div className="w-full p-4 bg-slate-900 border border-slate-800/80 rounded-2xl shadow-sm hover:border-slate-700 hover:bg-slate-900/60 transition-all duration-200 flex items-center justify-between gap-4">
                    <div className="text-left">
                      <span className="font-semibold text-sm text-slate-200 group-hover:text-blue-400 transition-colors block">
                        {link.title}
                      </span>
                      <span className="text-2xs text-slate-400 block mt-0.5">
                        {link.url.replace("https://", "")}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-center h-8 w-8 rounded-xl bg-slate-950 border border-slate-800 group-hover:border-slate-700 group-hover:bg-slate-800 transition-all shrink-0">
                      <svg
                        className="w-4 h-4 text-slate-400 group-hover:text-blue-400 transform group-hover:translate-x-0.5 transition-all"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Footer branding */}
            <div className="text-center pt-4">
              <span className="text-3xs tracking-widest text-slate-600 uppercase font-mono">
                Powered by Paza Core Team
              </span>
            </div>

          </div>
        </section>

      </div>
    </main>
  );
}