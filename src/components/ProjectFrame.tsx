import React from "react";
import Image from "next/image";
import { Lock } from "lucide-react";
import type { Project } from "@/data/projects";
import { getShots } from "@/data/project-shots";

/**
 * Shows a project the honest way: a real full-page screenshot of the live site in a browser frame
 * (hover to scroll it), otherwise the client's own logo on a quiet tile. Never a mock-up.
 */
export function ProjectFrame({
  work,
  sizes = "(min-width: 1024px) 60vw, 100vw",
  priority = false,
}: {
  work: Project;
  sizes?: string;
  priority?: boolean;
}) {
  const host = new URL(work.liveUrl).host;
  const shots = getShots(work.slug);

  if (shots) {
    return (
      <div className="shot bg-white">
        <div className="shot-bar" aria-hidden="true">
          <span className="shot-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="shot-url">
            <Lock size={12} className="text-[#4ADE80]" />
            <span className="truncate">{host}</span>
          </span>
        </div>
        <div className="group relative aspect-[16/10] overflow-hidden [container-type:size]" data-cursor="Scroll">
          <Image
            src={shots.desktop.src}
            alt={`Home page of ${work.clientName}`}
            width={shots.desktop.w}
            height={shots.desktop.h}
            sizes={sizes}
            priority={priority}
            className="lb-scroll absolute left-0 top-0 w-full group-hover:[transform:translateY(calc(-100%_+_100cqh))]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex aspect-[16/10] items-center justify-center rounded-frame border border-line bg-paper-2">
      <Image
        src={work.logoPath}
        alt={`${work.clientName} logo`}
        width={240}
        height={240}
        sizes="240px"
        className="h-auto max-h-[45%] w-auto max-w-[45%] rounded-card object-contain"
      />
    </div>
  );
}
