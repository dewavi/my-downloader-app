import yt_dlp
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
import requests

app = FastAPI()

# IMPORTANT: Update with your frontend URL after deployment
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/info")
async def get_video_info(url: str = Query(...)):
    ydl_opts = {'quiet': True, 'no_warnings': True}
    try:
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(url, download=False)
            return {
                "title": info.get('title', 'Video'),
                "thumbnail": info.get('thumbnail'),
                "platform": "Social Media",
                "original_url": url
            }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/api/download")
async def download_video(url: str, type: str = "video"):
    format_selection = 'bestvideo+bestaudio/best' if type == "video" else 'bestaudio/best'
    
    ydl_opts = {
        'format': format_selection,
        'quiet': True,
        'outtmpl': '-', 
    }

    try:
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(url, download=False)
            download_url = info['url']
            
            # Stream the file through the server
            response = requests.get(download_url, stream=True)
            filename = f"download.{'mp4' if type == 'video' else 'mp3'}"
            
            return StreamingResponse(
                response.iter_content(chunk_size=1024*1024),
                media_type="application/octet-stream",
                headers={"Content-Disposition": f"attachment; filename={filename}"}
            )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))