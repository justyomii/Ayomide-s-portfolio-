"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ANNIVERSARY_SESSION_KEY,
  isAnniversaryWindow,
} from "@/lib/anniversary-window";
import dynamic from "next/dynamic";
import { anniversaryLetter } from "@/lib/anniversary-letter";
import "./anniversary-intro.css";

const GiftScene = dynamic(() => import("./GiftScene"), { ssr: false });

type Stage = "sealed" | "opening" | "card" | "unfolding" | "reading";
export function AnniversaryIntro() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const openLetterRef = useRef<HTMLButtonElement>(null);
  const letterRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);
  const [stage, setStage] = useState<Stage>("sealed");
  const [reduced, setReduced] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [musicError, setMusicError] = useState(false);

  const finish = useCallback(() => {
    if (!dialogRef.current?.open) return;
    audioRef.current?.pause();
    setPlaying(false);
    dialogRef.current.close();
    setActive(false);
    try {
      sessionStorage.setItem(ANNIVERSARY_SESSION_KEY, "seen");
    } catch {
      /* Storage is optional. */
    }
    document
      .querySelector<HTMLElement>(".identity-name")
      ?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const preview =
      new URLSearchParams(window.location.search).get("anniversary") ===
      "preview";
    let seen = false;
    try {
      seen = sessionStorage.getItem(ANNIVERSARY_SESSION_KEY) === "seen";
    } catch {
      /* Storage is optional. */
    }
    if (!preview && (!isAnniversaryWindow(Date.now()) || seen)) return;
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const dialog = dialogRef.current;
    const audio = audioRef.current;
    if (!dialog?.showModal) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    setActive(true);
    const restoreScroll = () => {
      document.body.style.overflow = previousOverflow;
    };
    dialog.addEventListener("close", restoreScroll);
    return () => {
      audio?.pause();
      dialog.removeEventListener("close", restoreScroll);
      dialog.close();
      restoreScroll();
    };
  }, []);

  useEffect(() => {
    if (stage !== "opening" && stage !== "unfolding") return;
    const next = stage === "opening" ? "card" : "reading";
    const timer = window.setTimeout(
      () => setStage(next),
      reduced ? 0 : stage === "opening" ? 4000 : 2400,
    );
    return () => window.clearTimeout(timer);
  }, [stage, reduced]);

  useEffect(() => {
    if (!dialogRef.current?.open) return;
    if (stage === "card") openLetterRef.current?.focus({ preventScroll: true });
    if (stage === "reading") {
      dialogRef.current.scrollTop = 0;
      letterRef.current?.focus({ preventScroll: true });
    }
  }, [stage]);

  async function playMusic() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.22;
    try {
      await audio.play();
      // A pending play request must not restart sound after the dialog closes.
      if (!dialogRef.current?.open) audio.pause();
      else {
        setPlaying(true);
        setMusicError(false);
      }
    } catch {
      setPlaying(false);
      setMusicError(true);
    }
  }

  function openGift() {
    void playMusic();
    setStage(reduced ? "reading" : "opening");
  }

  return (
    <dialog
      ref={dialogRef}
      className="anniversary-intro"
      data-stage={stage}
      data-reduced={reduced}
      aria-labelledby="anniversary-title"
      onCancel={(event) => {
        event.preventDefault();
        finish();
      }}
    >
      <audio
        ref={audioRef}
        src="/gift/cant-help-falling-in-love.mp3"
        loop
        preload="none"
      />
      <div className="gift-toolbar">
        <span className="gift-date">16 December · For Ayomide</span>
        <div className="gift-controls">
          {stage !== "sealed" && (
            <button
              type="button"
              className="gift-music"
              aria-pressed={playing}
              onClick={() => {
                if (playing) {
                  audioRef.current?.pause();
                  setPlaying(false);
                } else void playMusic();
              }}
            >
              <span aria-hidden="true">{playing ? "♫" : "♪"}</span>{" "}
              {playing ? "Mute music" : "Play music"}
            </button>
          )}
          <button type="button" className="gift-skip" onClick={finish}>
            Skip to portfolio <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
      {stage !== "reading" ? (
        <div className="gift-composition">
          <p className="gift-eyebrow">A little something, made with love</p>
          <h2 id="anniversary-title">
            Happy anniversary,
            <br />
            <em>my love.</em>
          </h2>
          {active && <GiftScene stage={stage} reduced={reduced} />}
          <div className="gift-stage-action">
            {stage === "sealed" && (
              <>
                <p>Something to hold. A few words to keep.</p>
                <button
                  type="button"
                  className="gift-primary"
                  autoFocus
                  onClick={openGift}
                >
                  Open your gift <span aria-hidden="true">↗</span>
                </button>
                <span className="gift-audio-note">
                  Best enjoyed with sound on
                </span>
              </>
            )}
            {stage === "opening" && (
              <p role="status">A little surprise, just for you…</p>
            )}
            {stage === "card" && (
              <>
                <p>There’s a letter inside.</p>
                <button
                  ref={openLetterRef}
                  type="button"
                  className="gift-primary"
                  onClick={() => setStage("unfolding")}
                >
                  Open your letter <span aria-hidden="true">♡</span>
                </button>
              </>
            )}
            {stage === "unfolding" && (
              <p role="status">For all that you are.</p>
            )}
          </div>
        </div>
      ) : (
        <div className="gift-reading">
          <article
            ref={letterRef}
            tabIndex={-1}
            className="gift-letter"
            aria-label="Your anniversary letter"
          >
            <div className="letter-meta">
              <span>A letter for you</span>
              <span>16.12.2026</span>
            </div>
            <span className="letter-ornament" aria-hidden="true">
              ♡
            </span>
            <h2 id="anniversary-title">
              Happy anniversary,
              <br />
              <em>Ayomide.</em>
            </h2>
            <div className="letter-copy">
              <p className="letter-salutation">My love,</p>
              {anniversaryLetter.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
              <p className="letter-ending">
                Happy anniversary, my girl.
                <br />I love you.
              </p>
            </div>
            <p className="letter-signature">
              Always yours,
              <br />
              <span>Akachukwu</span>
            </p>
          </article>
          <div className="letter-afterword">
            <p>And now, something for everything you’re becoming.</p>
            <button type="button" className="gift-primary" onClick={finish}>
              Your new little corner of the internet{" "}
              <span aria-hidden="true">↗</span>
            </button>
            <span className="gift-track">
              Can’t Help Falling in Love · David Bay Music
            </span>
          </div>
        </div>
      )}
      {musicError && (
        <p className="gift-music-error" role="status">
          Music couldn’t start. You can try “Play music” again.
        </p>
      )}
    </dialog>
  );
}
