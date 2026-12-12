import { useEffect, useRef, useState } from "react";
import useLanguage from "../hooks/useLanguage";
import { X, ChevronLeft, ChevronRight } from "./Icons";

export default function ImageViewer({ images, initialIndex, title, onClose }) {
    const { t } = useLanguage();
    const [index, setIndex] = useState(initialIndex);
    const dialogRef = useRef(null);
    const photo = images[index];
    const move = direction => setIndex(current => (current + direction + images.length) % images.length);

    useEffect(() => {
        // Warm adjacent full-size images so keyboard navigation stays responsive.
        for (const offset of [-1, 1]) {
            const image = new Image();
            image.src = images[(index + offset + images.length) % images.length].src;
        }
    }, [images, index]);

    useEffect(() => {
        const trigger = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        dialogRef.current.showModal();
        return () => {
            document.body.style.overflow = previousOverflow;
            trigger?.focus({ preventScroll: true });
        };
    }, []);

    return (
        <dialog ref={dialogRef} className="photo-viewer" aria-labelledby="photo-viewer-title"
            onCancel={event => { event.preventDefault(); onClose(); }}
            onClick={event => { if (event.target === event.currentTarget) onClose(); }}
            onKeyDown={event => {
                if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                    event.preventDefault();
                    move(event.key === "ArrowLeft" ? -1 : 1);
                }
            }}>
            <div className="photo-viewer-panel">
                <div className="photo-viewer-header">
                    <span id="photo-viewer-title">{t(title)}</span>
                    <button type="button" onClick={onClose} aria-label={t("Close viewer")}><X size={21} /></button>
                </div>
                <div className="photo-viewer-stage">
                    <img key={photo.src} src={photo.src} alt={t(photo.alt || photo.title)} />
                </div>
                <div className="photo-viewer-footer">
                    <div aria-live="polite" aria-atomic="true"><span className="photo-count">{index + 1} / {images.length}</span><span>{t(photo.title)}</span></div>
                    <div className="photo-viewer-controls">
                        <button type="button" onClick={() => move(-1)} aria-label={t("Previous image")}><ChevronLeft size={22} /></button>
                        <button type="button" onClick={() => move(1)} aria-label={t("Next image")}><ChevronRight size={22} /></button>
                    </div>
                </div>
            </div>
        </dialog>
    );
}
