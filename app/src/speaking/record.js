/* Recording your voice (getUserMedia + MediaRecorder), for shadowing: compare yourself with the model.
   const rec = await openMic(); rec.start(); const url = await rec.stop(); rec.close() */
export const canRecord = () => typeof window !== 'undefined' && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
export async function openMic() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
  let mr = null, chunks = [], done = null, last = null;
  return {
    start() {
      chunks = []; mr = new MediaRecorder(stream);
      mr.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      const p = new Promise(res => { done = res; });
      mr.onstop = () => { if (last) URL.revokeObjectURL(last); last = chunks.length ? URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || 'audio/webm' })) : null; done(last); };
      mr.start(); mr._p = p;
    },
    stop() { if (!mr || mr.state === 'inactive') return Promise.resolve(last); const p = mr._p; mr.stop(); return p; },
    recording: () => !!mr && mr.state === 'recording',
    close() { try { if (mr && mr.state !== 'inactive') mr.stop(); } catch (e) {} stream.getTracks().forEach(t => t.stop()); if (last) URL.revokeObjectURL(last); },
  };
}
export const playUrl = url => new Promise(res => { if (!url) return res(); const a = new Audio(url); a.onended = res; a.onerror = res; a.play().catch(res); });
