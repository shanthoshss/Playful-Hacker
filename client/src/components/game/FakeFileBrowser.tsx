import { useEffect, useState, useMemo } from "react";
import { useGameStore } from "@/lib/stores/useGameStore";
import { motion, AnimatePresence } from "framer-motion";

interface FakeFile {
  id: string;
  name: string;
  type: "folder" | "file" | "image" | "doc";
  size?: string;
  status: "idle" | "scanning" | "accessed" | "uploading";
}

const FAKE_FILES: FakeFile[] = [
  { id: "1", name: "definitely_not_passwords.txt", type: "doc", size: "2.3 KB", status: "idle" },
  { id: "2", name: "embarrassing_photos", type: "folder", status: "idle" },
  { id: "3", name: "secret_diary.docx", type: "doc", size: "156 KB", status: "idle" },
  { id: "4", name: "cat_pictures", type: "folder", status: "idle" },
  { id: "5", name: "browser_history.log", type: "file", size: "892 MB", status: "idle" },
  { id: "6", name: "my_fanfiction.pdf", type: "doc", size: "1.2 GB", status: "idle" },
  { id: "7", name: "totally_normal_folder", type: "folder", status: "idle" },
  { id: "8", name: "search_history_2024.csv", type: "file", size: "420 KB", status: "idle" },
  { id: "9", name: "selfie_deleted_023.jpg", type: "image", size: "3.4 MB", status: "idle" },
  { id: "10", name: "homework.zip", type: "file", size: "69 GB", status: "idle" },
  { id: "11", name: "mom_dont_look", type: "folder", status: "idle" },
  { id: "12", name: "minecraft_saves", type: "folder", status: "idle" },
];

const FILE_ICONS: Record<string, string> = {
  folder: "📁",
  file: "📄",
  image: "🖼️",
  doc: "📝",
};

export function FakeFileBrowser() {
  const { hackLevel, phase } = useGameStore();
  const [files, setFiles] = useState<FakeFile[]>([]);
  const [currentPath, setCurrentPath] = useState("C:\\Users\\You\\Documents");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showBrowser, setShowBrowser] = useState(false);
  
  useEffect(() => {
    if (hackLevel >= 4 && phase === "playing") {
      setShowBrowser(true);
      setFiles(FAKE_FILES.map(f => ({ ...f, status: "idle" as const })));
    } else {
      setShowBrowser(false);
    }
  }, [hackLevel, phase]);
  
  useEffect(() => {
    if (!showBrowser || hackLevel < 4) return;
    
    const scanInterval = setInterval(() => {
      setFiles(prev => {
        const updated = [...prev];
        const idleFiles = updated.filter(f => f.status === "idle");
        
        if (idleFiles.length > 0 && Math.random() < 0.3) {
          const randomFile = idleFiles[Math.floor(Math.random() * idleFiles.length)];
          const fileIndex = updated.findIndex(f => f.id === randomFile.id);
          
          if (fileIndex !== -1) {
            updated[fileIndex] = { ...updated[fileIndex], status: "scanning" };
            
            setTimeout(() => {
              setFiles(prev2 => {
                const next = [...prev2];
                const idx = next.findIndex(f => f.id === randomFile.id);
                if (idx !== -1) {
                  next[idx] = { ...next[idx], status: "accessed" };
                }
                return next;
              });
              
              if (hackLevel >= 6 && Math.random() < 0.3) {
                setTimeout(() => {
                  setFiles(prev2 => {
                    const next = [...prev2];
                    const idx = next.findIndex(f => f.id === randomFile.id);
                    if (idx !== -1) {
                      next[idx] = { ...next[idx], status: "uploading" };
                    }
                    return next;
                  });
                }, 1000);
              }
            }, 1500);
          }
        }
        
        return updated;
      });
    }, 2000);
    
    return () => clearInterval(scanInterval);
  }, [showBrowser, hackLevel]);
  
  useEffect(() => {
    if (!showBrowser) return;
    
    const progressInterval = setInterval(() => {
      const uploadingFiles = files.filter(f => f.status === "uploading");
      if (uploadingFiles.length > 0) {
        setUploadProgress(prev => Math.min(100, prev + Math.random() * 10));
      }
    }, 500);
    
    return () => clearInterval(progressInterval);
  }, [showBrowser, files]);
  
  if (!showBrowser) return null;
  
  const getStatusColor = (status: FakeFile["status"]) => {
    switch (status) {
      case "scanning": return "text-yellow-400";
      case "accessed": return "text-green-400";
      case "uploading": return "text-red-400";
      default: return "text-gray-300";
    }
  };
  
  const getStatusText = (status: FakeFile["status"]) => {
    switch (status) {
      case "scanning": return "SCANNING...";
      case "accessed": return "ACCESSED";
      case "uploading": return "UPLOADING...";
      default: return "";
    }
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 0.9, x: 0 }}
      className="fixed top-20 right-4 w-80 font-mono text-xs z-40 pointer-events-none"
    >
      <div className="bg-gray-900/95 border border-gray-600 rounded-lg shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-gray-700 to-gray-800 px-3 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-blue-400">📂</span>
            <span className="text-white text-xs font-bold">File Explorer</span>
          </div>
          <div className="flex gap-1">
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <div className="w-3 h-3 rounded-full bg-red-500" />
          </div>
        </div>
        
        <div className="bg-gray-800 px-2 py-1 text-gray-400 text-xs border-b border-gray-700">
          {currentPath}
        </div>
        
        <div className="max-h-48 overflow-y-auto">
          {files.slice(0, hackLevel >= 6 ? 12 : 8).map((file) => (
            <div
              key={file.id}
              className={`flex items-center justify-between px-2 py-1 border-b border-gray-800 ${
                file.status !== "idle" ? "bg-gray-800/50" : ""
              }`}
            >
              <div className="flex items-center gap-2">
                <span>{FILE_ICONS[file.type]}</span>
                <span className={`${getStatusColor(file.status)} truncate max-w-[140px]`}>
                  {file.name}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {file.size && <span className="text-gray-500">{file.size}</span>}
                {file.status !== "idle" && (
                  <span className={`${getStatusColor(file.status)} text-xs animate-pulse`}>
                    {getStatusText(file.status)}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
        
        {hackLevel >= 6 && uploadProgress > 0 && (
          <div className="px-2 py-2 bg-red-900/30 border-t border-red-500/30">
            <div className="text-red-400 text-xs mb-1">
              UPLOADING TO: totally-not-suspicious-server.ru
            </div>
            <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-red-500 transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            <div className="text-red-300 text-xs mt-1 text-right">
              {uploadProgress.toFixed(0)}%
            </div>
          </div>
        )}
        
        <div className="px-2 py-1 bg-gray-900 text-gray-500 text-xs">
          {files.filter(f => f.status === "accessed").length} files accessed | 
          {files.filter(f => f.status === "uploading").length} uploading
        </div>
      </div>
    </motion.div>
  );
}
