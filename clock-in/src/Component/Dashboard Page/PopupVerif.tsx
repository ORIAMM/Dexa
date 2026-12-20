import { useEffect, useRef, useState } from 'react';
import { CHECK_IN_PHOTO_TYPES, MAX_CHECK_IN_PHOTO_SIZE } from '../../lib/attendance';

type PopupVerifProps = {
  submitting: boolean;
  canSubmit: boolean;
  error: string | null;
  onClose: () => void;
  onConfirm: (photo: File) => void;
};

type SelectedPhoto = { file: File; url: string };

export default function PopupVerif({ submitting, canSubmit, error, onClose, onConfirm }: PopupVerifProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const cameraState = useRef<{ request: number; stream: MediaStream | null }>({ request: 0, stream: null });
  const [photo, setPhoto] = useState<SelectedPhoto | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [openingCamera, setOpeningCamera] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const camera = cameraState.current;
    dialog?.showModal();

    return () => {
      dialog?.close();
      camera.request++;
      camera.stream?.getTracks().forEach((track) => track.stop());
      camera.stream = null;
    };
  }, []);

  useEffect(() => {
    if (cameraActive && videoRef.current) videoRef.current.srcObject = cameraState.current.stream;
  }, [cameraActive]);

  useEffect(() => {
    return () => { if (photo) URL.revokeObjectURL(photo.url); };
  }, [photo]);

  function stopCamera() {
    cameraState.current.request++;
    cameraState.current.stream?.getTracks().forEach((track) => track.stop());
    cameraState.current.stream = null;
    setCameraActive(false);
    setOpeningCamera(false);
  }

  function selectPhoto(file: File) {
    stopCamera();
    setPhotoError(null);
    setPhoto(null);

    if (file.type && !CHECK_IN_PHOTO_TYPES.includes(file.type)) {
      setPhotoError('Choose a JPEG, PNG, or WebP image.');
      return;
    }

    if (file.size === 0 || file.size > MAX_CHECK_IN_PHOTO_SIZE) {
      setPhotoError('The photo must be at most 5 MB and cannot be empty.');
      return;
    }

    setPhoto({ file, url: URL.createObjectURL(file) });
  }

  async function openCamera() {
    setPhotoError(null);

    if (!navigator.mediaDevices?.getUserMedia) {
      setPhotoError('Camera unavailable. You can choose a photo instead.');
      return;
    }

    const request = ++cameraState.current.request;
    setOpeningCamera(true);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' }, audio: false,
      });

      if (request !== cameraState.current.request) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      cameraState.current.stream = stream;
      setPhoto(null);
      setCameraActive(true);
    } catch {
      if (request === cameraState.current.request) setPhotoError('Unable to access the camera. Allow camera access or choose a photo.');
    } finally {
      if (request === cameraState.current.request) setOpeningCamera(false);
    }
  }

  function capturePhoto() {
    const video = videoRef.current;
    if (!video?.videoWidth || !video.videoHeight) {
      setPhotoError('Wait for the camera preview to load.');
      return;
    }

    const canvas = document.createElement('canvas');
    const scale = Math.min(1, 1600 / Math.max(video.videoWidth, video.videoHeight));
    canvas.width = Math.round(video.videoWidth * scale);
    canvas.height = Math.round(video.videoHeight * scale);
    const context = canvas.getContext('2d');
    if (!context) {
      setPhotoError('Unable to capture a photo.');
      return;
    }

    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    const request = cameraState.current.request;
    canvas.toBlob((blob) => {
      if (request !== cameraState.current.request) return;
      if (blob) selectPhoto(new File([blob], 'check-in.jpg', { type: 'image/jpeg' }));
      else setPhotoError('Unable to capture a photo.');
    }, 'image/jpeg', 0.85);
  }

  function closeDialog() {
    if (!submitting) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="check-in-photo-title"
      onCancel={(event) => { event.preventDefault(); closeDialog(); }}
      onClick={(event) => { if (event.target === event.currentTarget) closeDialog(); }}
      className="fixed inset-0 m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] max-w-md overflow-y-auto rounded-xl border border-neutral-200 bg-white p-0 text-left text-neutral-900 shadow-xl backdrop:bg-black/50 [color-scheme:light]"
    >
      <div className="grid gap-4 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="grid gap-1">
            <h2 id="check-in-photo-title" className="m-0! text-xl! font-semibold! tracking-tight! text-accent!">Check In</h2>
            <p className="text-sm text-neutral-500">Take or upload a photo to confirm your attendance.</p>
          </div>
          <button type="button" aria-label="Close check-in dialog" onClick={closeDialog} disabled={submitting} className="flex size-9 shrink-0 items-center justify-center rounded-md border border-neutral-200 text-xl leading-none text-neutral-600 hover:bg-neutral-50 disabled:opacity-50">×</button>
        </div>

        <div className="grid min-h-44 place-items-center overflow-hidden rounded-lg border border-neutral-200 bg-neutral-50">
          {cameraActive ? (
            <video ref={videoRef} autoPlay playsInline muted className="max-h-[260px] w-full object-contain" aria-label="Camera preview" />
          ) : photo ? (
            <img src={photo.url} alt="Selected check-in photo" onError={() => { setPhoto(null); setPhotoError('Unable to preview this image. Choose another photo.'); }} className="max-h-[260px] w-full object-contain" />
          ) : (
            <div className="grid justify-items-center gap-2 px-4 py-8 text-center text-sm text-neutral-600">
              <span className="font-medium">No photo selected</span>
              <span className="text-xs text-neutral-500">JPEG, PNG or WebP · Maximum 5 MB</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2">
          <label className="grid cursor-pointer place-items-center rounded-md border border-neutral-300 px-3 py-2.5 text-center text-sm font-semibold text-neutral-700 hover:bg-neutral-50 focus-within:outline-2 focus-within:outline-accent">
            Choose Photo
            <input
              type="file"
              accept={CHECK_IN_PHOTO_TYPES.join(',')}
              aria-label="Choose check-in photo"
              disabled={submitting}
              className="sr-only"
              onChange={(event) => {
                const file = event.currentTarget.files?.[0];
                if (file) selectPhoto(file);
                event.currentTarget.value = '';
              }}
            />
          </label>
          <button type="button" disabled={submitting || openingCamera} onClick={cameraActive ? capturePhoto : () => void openCamera()} className="rounded-md border border-accent px-3 py-2.5 text-sm font-semibold text-accent hover:bg-accent/5 focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-50">
            {openingCamera ? 'Opening…' : cameraActive ? 'Capture Photo' : 'Use Camera'}
          </button>
        </div>

        {(photoError || error) && <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-800">{photoError || error}</p>}

        <div className="flex flex-wrap justify-end gap-2 border-t border-neutral-200 pt-4">
          <button type="button" onClick={closeDialog} disabled={submitting} className="rounded-lg border border-neutral-300 px-4 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-neutral-50 disabled:opacity-50">Cancel</button>
          <button type="button" onClick={() => { if (photo) onConfirm(photo.file); }} disabled={!photo || submitting || !canSubmit || openingCamera} className="rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-50">
            {submitting ? 'Checking in…' : 'Confirm Check In'}
          </button>
        </div>
      </div>
    </dialog>
  );
}
