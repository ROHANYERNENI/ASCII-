import { useCallback, useEffect, useRef, useState } from 'react';
export function useCamera() {
  const videoRef = useRef<HTMLVideoElement>(null); const streamRef = useRef<MediaStream | null>(null);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]), [error, setError] = useState(''), [active, setActive] = useState(false);
  const stop = useCallback(() => { streamRef.current?.getTracks().forEach(t=>t.stop()); streamRef.current=null; if(videoRef.current) videoRef.current.srcObject=null; setActive(false); }, []);
  const start = useCallback(async (deviceId?: string) => { try { setError(''); stop(); const stream=await navigator.mediaDevices.getUserMedia({video:{deviceId:deviceId?{exact:deviceId}:undefined},audio:false}); streamRef.current=stream; if(videoRef.current){ videoRef.current.srcObject=stream; await videoRef.current.play(); } setActive(true); const all=await navigator.mediaDevices.enumerateDevices(); setDevices(all.filter(d=>d.kind==='videoinput')); } catch(e) { setError(e instanceof Error ? e.message : 'Camera unavailable'); setActive(false); } },[stop]);
  useEffect(()=>()=>stop(),[stop]); return { videoRef, devices, error, active, start, stop };
}
