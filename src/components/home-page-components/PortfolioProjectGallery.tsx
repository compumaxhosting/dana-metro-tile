"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "@/components/TargetBlankLink";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

const projectTypes = [
  { title: "Tiles", image: "/images/c1.webp", alt: "Tile installation project" },
  { title: "Stones", image: "/images/f1.webp", alt: "Natural stone installation project" },
  { title: "Masonry", image: "/images/d1.webp", alt: "Masonry paving project" },
];

type ProjectType = (typeof projectTypes)[number];

function getAdjacentProject(
  currentProject: ProjectType | null,
  direction: -1 | 1,
) {
  if (!currentProject) return null;

  const currentIndex = projectTypes.findIndex(
    (project) => project.title === currentProject.title,
  );
  const nextIndex =
    (currentIndex + direction + projectTypes.length) % projectTypes.length;

  return projectTypes[nextIndex] ?? currentProject;
}

export default function PortfolioProjectGallery() {
  const [selectedProject, setSelectedProject] = useState<ProjectType | null>(
    null,
  );
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!selectedProject || !dialog) return;

    if (!dialog.open) dialog.showModal();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setSelectedProject((current) => getAdjacentProject(current, 1));
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setSelectedProject((current) => getAdjacentProject(current, -1));
      } else if (event.key === "Escape") {
        event.preventDefault();
        dialog.close();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  return (
    <>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projectTypes.map((project) => (
          <button
            key={project.title}
            type="button"
            onClick={() => setSelectedProject(project)}
            aria-label={`Open ${project.title} image preview`}
            className="group relative aspect-[4/3] overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel"
          >
            <Image
              src={project.image}
              alt={project.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <span className="absolute bottom-6 left-6 font-cormorant text-3xl text-white">
              {project.title}
            </span>
          </button>
        ))}
      </div>

      {selectedProject && (
        <dialog
          ref={dialogRef}
          aria-labelledby="portfolio-preview-title"
          onCancel={(event) => {
            event.preventDefault();
            event.currentTarget.close();
          }}
          onClose={() => setSelectedProject(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              event.currentTarget.close();
            }
          }}
          className="fixed inset-0 m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-5xl overflow-visible border-0 bg-transparent p-0 text-left backdrop:bg-black/85"
        >
          <div className="relative bg-theme-cream p-4 shadow-2xl sm:p-6">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close image preview"
              className="absolute right-2 top-2 z-10 flex h-10 w-10 items-center justify-center bg-theme-cream text-premium-black transition-colors hover:bg-caramel hover:text-white"
            >
              <X aria-hidden="true" size={20} />
            </button>

            <div className="relative">
              <Image
                src={selectedProject.image}
                alt={selectedProject.alt}
                width={1600}
                height={1000}
                sizes="90vw"
                className="mx-auto max-h-[65vh] w-full bg-premium-black object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setSelectedProject((current) =>
                    getAdjacentProject(current, -1),
                  )
                }
                aria-label="Previous image"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-black/70 text-white transition-colors hover:bg-caramel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ChevronLeft aria-hidden="true" size={24} />
              </button>
              <button
                type="button"
                onClick={() =>
                  setSelectedProject((current) =>
                    getAdjacentProject(current, 1),
                  )
                }
                aria-label="Next image"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-black/70 text-white transition-colors hover:bg-caramel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ChevronRight aria-hidden="true" size={24} />
              </button>
            </div>

            <div className="mt-4 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <h2
                id="portfolio-preview-title"
                className="font-cormorant text-2xl text-premium-black"
              >
                {selectedProject.title}
              </h2>
              <Link
                href="/gallery"
                className="inline-flex min-h-12 items-center justify-center gap-3 bg-caramel px-7 font-sans text-xs uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#9f6a25]"
              >
                View Our Project Gallery
                <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
