"use client";
import { useState } from 'react';

export default function DownloaderPage({ params }: { params: { platform: string } }) {
  const [url, setUrl] = useState('');
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const platformName = params.platform.replace('-', ' ');
  // CHANGE THIS to your Railway URL after deploying backend
  const API_BASE = "http://localhost:8000"; 

  const fetchInfo = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/info?url=${encodeURIComponent(url)}`);
      const json = await res.json();
      setData(json);
    } catch (err) {
      alert("Error fetching video info");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans p-4">
      {/* AD SLOT */}
      <div className="max-w-4xl mx-auto h-24 bg-slate-900 border border-slate-800 mb-8 flex items-center justify-center">
        <span className="text-slate-600 text-xs">AD-SLOT-TOP</span>
      </div>

      <div className="max-w-2xl mx-auto space-y-8">
        <header className="text-center">
          <h1 className="text-4xl font-bold capitalize">Free {platformName} Downloader</h1>
          <p className="text-slate-400 mt-2">Download Shorts and Reels in high quality instantly.</p>
        </header>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-2xl">
          <div className="flex flex-col md:flex-row gap-3">
            <input 
              className="flex-1 bg-slate-950 border border-slate-700 p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              placeholder={`Paste ${platformName} link here...`}
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
            <button 
              onClick={fetchInfo}
              className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-bold transition-all"
            >
              {loading ? "Searching..." : "Fetch"}
            </button>
          </div>

          {data && (
            <div className="mt-8 border-t border-slate-800 pt-6 animate-in fade-in zoom-in duration-300">
              <div className="flex gap-4 items-center">
                <img src={data.thumbnail} className="w-32 h-32 object-cover rounded-lg" alt="Thumbnail" />
                <div>
                  <h3 className="font-semibold line-clamp-2">{data.title}</h3>
                  <div className="mt-4 flex gap-2">
                    <a href={`${API_BASE}/api/download?url=${encodeURIComponent(url)}&type=video`} className="bg-green-600 px-4 py-2 rounded text-sm font-bold">Video (MP4)</a>
                    <a href={`${API_BASE}/api/download?url=${encodeURIComponent(url)}&type=audio`} className="bg-slate-700 px-4 py-2 rounded text-sm font-bold">Audio (MP3)</a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* SEO CONTENT SECTION */}
        <section className="prose prose-invert max-w-none bg-slate-900 p-8 rounded-2xl border border-slate-800">
          <h2 className="text-2xl font-bold">How to download {platformName} Reels?</h2>
          <p className="text-slate-400">Our tool is optimized for the fastest possible extraction of {platformName} content. Simply copy the link from your app, paste it into our tool, and save it to your device.</p>
          <ul className="text-slate-400">
            <li>Supports HD 1080p downloads.</li>
            <li>Convert video to MP3 audio files.</li>
            <li>No registration or login required.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}