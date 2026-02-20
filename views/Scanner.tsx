
import React, { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { processReceiptWithGemini } from '../services/geminiService';

interface ScannerProps {
  onScanComplete: (result: any) => void;
}

const Scanner: React.FC<ScannerProps> = ({ onScanComplete }) => {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    const startCamera = async () => {
      try {
        const s = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'environment' } 
        });
        setStream(s);
        if (videoRef.current) {
          videoRef.current.srcObject = s;
        }
      } catch (err) {
        console.error("Error accessing camera:", err);
        alert("Não foi possível acessar a câmera.");
      }
    };

    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleCapture = async () => {
    if (!videoRef.current || !canvasRef.current) return;

    setIsProcessing(true);
    const context = canvasRef.current.getContext('2d');
    if (!context) return;

    canvasRef.current.width = videoRef.current.videoWidth;
    canvasRef.current.height = videoRef.current.videoHeight;
    context.drawImage(videoRef.current, 0, 0);

    const base64Image = canvasRef.current.toDataURL('image/jpeg');
    
    try {
      const result = await processReceiptWithGemini(base64Image);
      onScanComplete({ ...result, image: base64Image });
      navigate('/verification');
    } catch (error) {
      alert("Erro ao processar imagem.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-background-dark font-display text-white overflow-hidden min-h-screen relative">
      <div className="fixed inset-0 z-0">
        <video 
          ref={videoRef} 
          autoPlay 
          playsInline 
          className="w-full h-full object-cover opacity-80"
        />
        <canvas ref={canvasRef} className="hidden" />
      </div>

      <div className="fixed inset-0 z-10 flex flex-col">
        <div className="flex items-center justify-between px-6 pt-14 pb-6 bg-gradient-to-b from-background-dark/80 to-transparent">
          <button 
            onClick={() => navigate('/dashboard')}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-background-dark/40 backdrop-blur-md text-white"
          >
            <span className="material-icons">close</span>
          </button>
          <div className="text-center">
            <h1 className="text-lg font-bold tracking-tight">Escanear Recibo</h1>
            <p className="text-xs text-primary/80 font-medium">Passo 1 de 2</p>
          </div>
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-background-dark/40 backdrop-blur-md text-white">
            <span className="material-icons">flash_on</span>
          </button>
        </div>

        <div className="relative flex-grow flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-background-dark/40"></div>
          <div className="relative w-[80%] h-[60%] border-0">
            <div className="absolute -top-16 left-0 right-0 flex justify-center">
              <div className="bg-background-dark/80 backdrop-blur-xl px-4 py-2 rounded-full border border-primary/20 flex items-center gap-2">
                <span className="material-icons text-primary text-sm">filter_center_focus</span>
                <span className="text-sm font-medium">Alinhe no quadro</span>
              </div>
            </div>
            
            {/* Scanner corners */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-2xl"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-2xl"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-2xl"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-2xl"></div>
            
            {/* Animated scanning bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50 shadow-[0_0_15px_#1ce36c] animate-pulse"></div>
          </div>
        </div>

        <div className="px-6 pb-12 pt-8 bg-gradient-to-t from-background-dark/90 to-transparent flex flex-col items-center gap-6">
          <p className="text-white/60 text-sm text-center px-8">
            {isProcessing ? "Processando recibo com IA..." : "O OCR extrairá automaticamente a data, valor total e fornecedor."}
          </p>

          <div className="flex items-center justify-between w-full max-w-xs relative pb-10">
            <div className="flex flex-col items-center gap-2">
              <button className="w-12 h-12 rounded-xl overflow-hidden border-2 border-white/20 bg-white/5 active:scale-95 transition-transform">
                <img className="w-full h-full object-cover" src="https://picsum.photos/100/100" alt="Galeria" />
              </button>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-white/50">Galeria</span>
            </div>

            <button 
              onClick={handleCapture}
              disabled={isProcessing}
              className={`relative w-24 h-24 rounded-full flex items-center justify-center group active:scale-90 transition-transform ${isProcessing ? 'opacity-50' : ''}`}
            >
              <div className="absolute inset-0 rounded-full border-4 border-primary animate-ping opacity-25"></div>
              <div className="absolute inset-0 rounded-full border-4 border-primary"></div>
              <div className="w-20 h-20 rounded-full bg-white shadow-lg flex items-center justify-center">
                <div className="w-18 h-18 rounded-full border-2 border-background-dark/5 bg-transparent"></div>
              </div>
            </button>

            <div className="flex flex-col items-center gap-2">
              <button className="w-12 h-12 rounded-full border-2 border-white/20 flex items-center justify-center bg-white/5 active:scale-95 transition-transform">
                <span className="material-icons text-white/80">help_outline</span>
              </button>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-white/50">Ajuda</span>
            </div>

            {/* Manual Entry Button */}
            <button 
              onClick={() => navigate('/manual-entry')}
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center gap-2 active:scale-95 transition-transform"
            >
              <span className="material-icons text-primary text-sm">edit_note</span>
              <span className="text-[11px] font-bold uppercase tracking-wider">Entrada Manual</span>
            </button>
          </div>

          <div className="flex gap-6 items-center">
            <span className="text-sm font-bold text-primary border-b-2 border-primary">RECIBO</span>
            <span className="text-sm font-bold text-white/40">NOTA FISCAL</span>
            <span className="text-sm font-bold text-white/40">LOTE</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scanner;
