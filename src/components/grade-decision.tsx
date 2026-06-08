"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { PartyPopper, Sparkles, Skull, Volume2 } from "lucide-react";

interface YTPlayer {
  playVideo: () => void;
  unMute: () => void;
  mute: () => void;
  isMuted: () => boolean;
  setVolume: (v: number) => void;
}

interface YTNamespace {
  Player: new (
    el: HTMLElement,
    opts: {
      videoId: string;
      playerVars?: Record<string, number | string>;
      events?: { onReady?: (e: { target: YTPlayer }) => void };
    }
  ) => YTPlayer;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

function RickrollPlayer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const [showSoundButton, setShowSoundButton] = useState(false);

  useEffect(() => {
    const createPlayer = () => {
      if (!containerRef.current || !window.YT) return;
      playerRef.current = new window.YT.Player(containerRef.current, {
        videoId: "dQw4w9WgXcQ",
        playerVars: {
          // stumm starten -> spielt auf JEDEM Gerät (auch Handy) sofort los
          autoplay: 1,
          mute: 1,
          rel: 0,
          playsinline: 1,
          controls: 1,
        },
        events: {
          onReady: (e) => {
            e.target.playVideo();
            // Ton erzwingen (klappt auf PC); auf Handy ggf. blockiert
            e.target.unMute();
            e.target.setVolume(100);
            // nach kurzer Zeit prüfen, ob Ton wirklich an ist
            window.setTimeout(() => {
              if (playerRef.current?.isMuted()) {
                setShowSoundButton(true);
              }
            }, 400);
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      createPlayer();
    } else {
      const existing = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      );
      window.onYouTubeIframeAPIReady = createPlayer;
      if (!existing) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(tag);
      }
    }

    return () => {
      window.onYouTubeIframeAPIReady = undefined;
    };
  }, []);

  const enableSound = () => {
    const p = playerRef.current;
    if (!p) return;
    p.unMute();
    p.setVolume(100);
    p.playVideo();
    setShowSoundButton(false);
  };

  return (
    <div className="mx-auto mt-8 w-full max-w-xl">
      <div className="relative aspect-video overflow-hidden rounded-xl border-2 border-primary shadow-[4px_4px_0_var(--primary)]">
        <div ref={containerRef} className="size-full" />
        {showSoundButton && (
          <button
            type="button"
            onClick={enableSound}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-black/60 text-white backdrop-blur-sm"
          >
            <Volume2 className="size-12 animate-pulse" />
            <span className="font-mono text-lg font-bold">Tippen für Ton</span>
          </button>
        )}
      </div>
      {showSoundButton && (
        <Button className="mt-4 h-12 w-full text-base" onClick={enableSound}>
          <Volume2 className="size-5" />
          Ton einschalten
        </Button>
      )}
    </div>
  );
}

const dodgeLines = [
  "Hm. Wollen Sie nicht nochmal kurz nachdenken?",
  "Sicher? Boxer hätte einfach weitergearbeitet…",
  "Letzte Chance, das nochmal zu überlegen.",
  "Okay, gleich dürfen Sie klicken. Gleich.",
];

function fireConfetti() {
  const colors = ["#b23a2e", "#5a7a3a", "#d9a441", "#3f3220", "#e8dcc0"];
  const count = 90;
  for (let i = 0; i < count; i++) {
    const piece = document.createElement("div");
    piece.style.position = "fixed";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.top = "-20px";
    piece.style.width = 8 + Math.random() * 6 + "px";
    piece.style.height = 10 + Math.random() * 8 + "px";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.opacity = "0.9";
    piece.style.borderRadius = Math.random() > 0.5 ? "2px" : "50%";
    piece.style.zIndex = "9999";
    piece.style.pointerEvents = "none";
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    document.body.appendChild(piece);

    const fall = 1800 + Math.random() * 1500;
    const drift = (Math.random() - 0.5) * 300;
    piece.animate(
      [
        { transform: piece.style.transform + " translateY(0px)", opacity: 1 },
        {
          transform: `translate(${drift}px, 110vh) rotate(${Math.random() * 720}deg)`,
          opacity: 0.9,
        },
      ],
      { duration: fall, easing: "cubic-bezier(.2,.6,.4,1)" }
    );
    setTimeout(() => piece.remove(), fall);
  }
}

export function GradeDecision() {
  const [decision, setDecision] = useState<"yes" | "no" | null>(null);
  const [dodge, setDodge] = useState(0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const yesRef = useRef<HTMLButtonElement>(null);

  const dodgeNoButton = () => {
    if (dodge >= dodgeLines.length) return; // ab jetzt klickbar – fair bleibt fair
    setOffset({
      x: (Math.random() - 0.5) * 220,
      y: (Math.random() - 0.5) * 120,
    });
    setDodge((d) => d + 1);
  };

  if (decision === "yes") {
    return (
      <div className="text-center">
        <PartyPopper className="mx-auto mb-4 size-12 text-primary" />
        <h3 className="font-mono text-2xl font-bold sm:text-3xl">
          Danke Frau Harth
        </h3>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Im nächsten Leben werd ich bestimmt in Englisch mehr Gas geben. 
        </p>

        <RickrollPlayer />

        <p className="mt-6 font-mono text-sm text-muted-foreground">
        </p>
        <Button
          variant="ghost"
          className="mt-6"
          onClick={() => setDecision(null)}
        >
          Nochmal anschauen
        </Button>
      </div>
    );
  }

  return (
    <>
      <div className="text-center">
        <p className="mb-2 font-mono text-sm uppercase tracking-widest text-muted-foreground">
          Die große Entscheidung 
        </p>
        <h3 className="text-2xl font-bold sm:text-3xl">
          Frau Harth, Sie entscheiden:
        </h3>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">

        </p>

        <div className="relative mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            ref={yesRef}
            size="lg"
            className="h-14 px-8 text-base shadow-[3px_3px_0_var(--primary)] transition-transform hover:-translate-y-0.5"
            onClick={() => {
              fireConfetti();
              setDecision("yes");
            }}
          >
            <Sparkles className="size-5" />
            Ja, du hast die 3 verdient
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="h-14 px-8 text-base"
            style={{
              transform: `translate(${offset.x}px, ${offset.y}px)`,
              transition: "transform 0.18s ease-out",
            }}
            onMouseEnter={dodgeNoButton}
            onFocus={dodgeNoButton}
            onClick={() => {
              if (dodge >= dodgeLines.length) setDecision("no");
              else dodgeNoButton();
            }}
          >
            Nö, eher nicht
          </Button>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
        </p>
      </div>

      {decision === "no" && (
        <div className="evil-bg fixed inset-0 z-[9998] flex items-center justify-center p-6 text-center">
          <div className="animate-shake max-w-lg">
            <Skull className="animate-flicker mx-auto mb-5 size-16 text-red-400 drop-shadow-[0_0_12px_rgba(255,0,0,0.7)]" />
            <h3 className="font-mono text-4xl font-black uppercase tracking-tight text-red-400 drop-shadow-[0_0_10px_rgba(255,0,0,0.6)] sm:text-5xl">
              Falsche
              <br />
              Entscheidung
            </h3>
            <p className="mt-5 font-mono text-lg font-semibold text-white">
              Sind Sie sicher? Das war jetzt aber wirklich knapp daneben.
            </p>
            <p className="mt-4 text-base text-white">
              Und Ich? Bleibe für immer auf der 4 für immer in meinem
              Abschlusszeugnis.{" "}
              <span className="font-semibold text-red-300">
                Eine einzige Entscheidung. Eine ganze Zukunft.
              </span>
            </p>
            <p className="mt-6 font-mono text-sm text-red-200">
              …oder Sie überlegen es sich nochmal ganz kurz.
            </p>
            <Button
              size="lg"
              className="mt-8 h-12 bg-red-600 px-8 text-base text-white hover:bg-red-500"
              onClick={() => {
                setDecision(null);
                setDodge(0);
                setOffset({ x: 0, y: 0 });
              }}
            >
              Okay, nochmal überlegen
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
