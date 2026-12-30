import { useEffect, useRef, useState } from "react";
import Icon from "./Icon.jsx";
import { resumes } from "../data/resumes.js";

export default function ResumeDownloads() {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)} aria-haspopup="dialog" className="inline-block cursor-pointer rounded-[15px] border border-transparent bg-white/12 px-3 py-1.5 transition-colors duration-300 hover:bg-white/25 hover:text-[#e1dede] focus-visible:outline-2 focus-visible:outline-offset-4" id="btn">
        Download CV
      </button>
      <dialog ref={dialogRef} aria-labelledby="resume-heading" aria-describedby="resume-description" onClose={() => setIsOpen(false)} onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) event.currentTarget.close();
      }} className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-[15px] border border-black/18 bg-[linear-gradient(135deg,#4b4b4b_0%,#d9d9d9_100%)] p-5 text-left font-montserrat text-[#212529] shadow-profile backdrop:bg-black/60 sm:p-6">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h2 id="resume-heading" className="text-xl font-bold">Download a resume</h2>
          <button type="button" onClick={() => dialogRef.current.close()} aria-label="Close resume downloads" className="cursor-pointer rounded-md bg-white/12 p-2 hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-4">
            <Icon name="close" className="size-5" />
          </button>
        </div>
        <p id="resume-description" className="mb-5 text-sm">Choose a PDF for the role you're applying for.</p>
        <ul className="space-y-3">
          {resumes.map(({ label, file }) => (
            <li key={file}>
              <a href={file} download className="block rounded-[15px] border border-black/18 bg-white/12 p-4 text-sm font-semibold transition duration-300 hover:bg-black hover:text-[#e1dede] focus-visible:outline-2 focus-visible:outline-offset-4">{label}</a>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
