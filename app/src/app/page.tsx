"use client";

import { useMemo, useState } from "react";
import {
  generateStoryboard,
  StoryboardBeat,
  StoryboardScene,
} from "@/lib/storyboard";

const sampleScript = `INT. COFFEE SHOP - MORNING
Sunlight filters through tall windows. MAYA (28) reviews sketches while the espresso machine hisses. A delivery biker rushes past the window, splashing rainwater.

MAYA
We launch today. No pressure.

Her phone buzzes with a message from LIAM (30), her co-founder.

LIAM (TEXT)
"Investor demo moved up. One hour."

She exhales, collecting prototypes into a case.

EXT. CITY STREET - LATE MORNING
Traffic hums under a grey sky. Maya jogs toward the metro, clutching the prototype case. A street musician's upbeat melody cuts through the drizzle.

She nearly collides with a CHILD chasing a kite. Maya swerves, steadies the kid, and keeps running. The kite spirals upward against the skyline.

INT. STARTUP HUB - CONFERENCE ROOM - AFTERNOON
A glass-walled room overlooks teams in motion. Liam arranges tablets while investors filter in. Maya arrives, slightly breathless, but composed.

MAYA
We only get one first impression. Let's make it cinematic.

They power on the demo units as lights dim and the presentation begins.`;

export default function Home() {
  const [script, setScript] = useState(sampleScript);
  const [scenes, setScenes] = useState<StoryboardScene[]>(
    generateStoryboard(sampleScript),
  );
  const [lastGenerated, setLastGenerated] = useState<Date | null>(new Date());

  const sceneCount = scenes.length;
  const beatCount = useMemo(
    () => scenes.reduce((total, scene) => total + scene.beats.length, 0),
    [scenes],
  );

  const handleGenerate = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = script.trim();
    if (!trimmed) {
      return;
    }
    const nextScenes = generateStoryboard(trimmed);
    setScenes(nextScenes);
    setLastGenerated(new Date());
  };

  return (
    <div className="min-h-screen bg-slate-100/80 pb-24 pt-12">
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 lg:px-8">
        <header className="rounded-3xl border border-slate-200 bg-white/70 p-10 shadow-sm backdrop-blur">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl space-y-4">
              <h1 className="text-3xl font-semibold text-slate-900 md:text-4xl">
                Storyboard Generation Workflow
              </h1>
              <p className="text-base leading-relaxed text-slate-600">
                Paste your script to translate narrative beats into actionable
                AI image prompts. The workflow analyzes each scene, defines
                start and end frames, and maintains visual continuity for
                production-ready storyboards.
              </p>
            </div>
            <div className="flex shrink-0 gap-3 text-sm text-slate-500">
              <StatBadge label="Scenes" value={sceneCount} />
              <StatBadge label="Visual Beats" value={beatCount} />
            </div>
          </div>
          <form
            onSubmit={handleGenerate}
            className="mt-8 flex flex-col gap-4"
          >
            <label
              htmlFor="script"
              className="text-sm font-medium uppercase tracking-wide text-slate-500"
            >
              Script Input
            </label>
            <textarea
              id="script"
              name="script"
              value={script}
              onChange={(event) => setScript(event.target.value)}
              className="h-64 w-full rounded-2xl border border-slate-200 bg-slate-50/60 p-5 text-sm leading-relaxed text-slate-800 shadow-inner outline-none transition focus:border-slate-400 focus:bg-white"
              spellCheck={false}
            />
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs uppercase tracking-wide text-slate-500">
                Last generated:{" "}
                {lastGenerated
                  ? lastGenerated.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : "—"}
              </p>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-lg shadow-slate-900/15 transition hover:translate-y-0.5 hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                Generate Storyboard Plan
              </button>
            </div>
          </form>
        </header>

        <section className="space-y-6">
          {scenes.map((scene) => (
            <SceneCard key={scene.id} scene={scene} />
          ))}
        </section>
      </main>
    </div>
  );
}

function SceneCard({ scene }: { scene: StoryboardScene }) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm backdrop-blur-md">
      <div className="flex flex-col gap-6 lg:flex-row lg:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            {scene.id.toUpperCase()}
          </p>
          <h2 className="text-2xl font-semibold text-slate-900">
            {scene.heading}
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
            {scene.summary}
          </p>
        </div>
        <div className="flex flex-col gap-3 text-sm text-slate-500">
          <InfoRow label="Location" value={scene.location} />
          <InfoRow
            label="Time of Day"
            value={scene.timeOfDay || "Unspecified"}
          />
          <div className="flex flex-wrap gap-2">
            {scene.characters.map((character) => (
              <span
                key={character}
                className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium uppercase tracking-wide text-slate-500"
              >
                {character}
              </span>
            ))}
            {!scene.characters.length && (
              <span className="text-xs uppercase tracking-wide text-slate-400">
                No characters detected
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="mt-8 space-y-6">
        {scene.beats.map((beat) => (
          <BeatCard key={beat.id} beat={beat} />
        ))}
      </div>
    </article>
  );
}

function BeatCard({ beat }: { beat: StoryboardBeat }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-6 shadow-inner">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
            Beat {beat.beatNumber}
          </p>
          <h3 className="text-lg font-semibold text-slate-900">
            {beat.focus}
          </h3>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="inline-flex items-center rounded-full bg-slate-900/5 px-3 py-1 font-medium uppercase tracking-wide">
            Start → End Continuity
          </span>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <FramePanel frame={beat.startFrame} />
        <FramePanel frame={beat.endFrame} />
      </div>

      <ul className="mt-6 space-y-2 text-xs text-slate-500">
        {beat.supportingDetails.map((detail, index) => (
          <li key={index} className="leading-relaxed">
            {detail}
          </li>
        ))}
      </ul>
    </div>
  );
}

function FramePanel({ frame }: { frame: StoryboardBeat["startFrame"] }) {
  return (
    <div className="rounded-xl border border-white/60 bg-white/80 p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
        {frame.title}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-slate-700">
        {frame.prompt}
      </p>
      <div className="mt-4 flex flex-wrap gap-2 text-[11px] uppercase tracking-wide text-slate-500">
        {frame.keywords.map((keyword) => (
          <span
            key={keyword}
            className="rounded-full bg-slate-100 px-3 py-1 font-medium"
          >
            {keyword}
          </span>
        ))}
      </div>
    </div>
  );
}

function StatBadge({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex min-w-[96px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-3 text-center shadow-sm">
      <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
        {label}
      </span>
      <span className="mt-1 text-2xl font-semibold text-slate-900">
        {value}
      </span>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-slate-500">
      <span className="font-semibold text-slate-400">{label}:</span>
      <span className="text-slate-600">{value}</span>
    </div>
  );
}
