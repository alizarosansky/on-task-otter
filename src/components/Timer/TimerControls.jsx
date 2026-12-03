import { useEffect, useRef, useState } from "react";
import EncouragementMessage from "./EncouragementMessage";
import Icon from "../Icon/Icon";
import { useTranslation } from "../../i18n";

const HOLD_DURATION_MS = 2000;

/**
 * Press-and-hold button for teacher check-in after the room gets too loud.
 * Holding for 2 seconds prevents accidental student taps on a smartboard.
 */
const TeacherHoldButton = ({ onConfirm, label, holdingLabel }) => {
  const [progress, setProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const rafRef = useRef(null);
  const startRef = useRef(null);
  const confirmedRef = useRef(false);

  const cancelHold = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    startRef.current = null;
    setIsHolding(false);
    setProgress(0);
  };

  useEffect(() => () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  }, []);

  const startHold = (event) => {
    if (event.type === "pointerdown" && event.button !== 0) return;
    if (isHolding) return;
    confirmedRef.current = false;
    setIsHolding(true);
    startRef.current = performance.now();

    const step = (now) => {
      const elapsed = now - startRef.current;
      const pct = Math.min(1, elapsed / HOLD_DURATION_MS);
      setProgress(pct);
      if (pct >= 1) {
        confirmedRef.current = true;
        cancelHold();
        onConfirm();
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
  };

  const handleKeyDown = (event) => {
    if ((event.key === " " || event.key === "Enter") && !event.repeat) {
      event.preventDefault();
      startHold(event);
    }
  };

  const handleKeyUp = (event) => {
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      cancelHold();
    }
  };

  return (
    <button
      className={`scene-timer-main teacher-hold-button ${isHolding ? "is-holding" : ""}`}
      type="button"
      onPointerDown={startHold}
      onPointerUp={cancelHold}
      onPointerLeave={cancelHold}
      onPointerCancel={cancelHold}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      onBlur={cancelHold}
      aria-label={label}
    >
      <span
        className="teacher-hold-fill"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <span className="teacher-hold-label">
        <Icon name="play" />
        {isHolding ? holdingLabel : label}
      </span>
    </button>
  );
};

// The session timer sits in the bottom-left corner of the otter's room.
const TimerControls = ({ timerSettings, showCountdown, hiddenTimerMode }) => {
  const { t } = useTranslation();
  const {
    timer,
    noiseTone,
    formatTime,
    needsTeacherResume,
    resumeAfterNoise,
    resetTimer,
    earnedStarsSoFar = 0,
    finishSessionEarly,
  } = timerSettings;

  const message = <EncouragementMessage mode={hiddenTimerMode} timer={timer} noiseTone={noiseTone} />;

  return (
    <section className="scene-timer" aria-label={t("session.label")}>
      <div className={`timer-display ${showCountdown ? "" : "time-hidden"}`} aria-live="off">
        {showCountdown ? formatTime(timer.secondsRemaining) : message}
      </div>

      {needsTeacherResume && <p className="timer-caption">{t("session.waiting")}</p>}

      {!timer.isComplete && earnedStarsSoFar > 0 && (
        <p className="timer-earned-so-far">
          ★ {t("session.earnedSoFar", { stars: earnedStarsSoFar })}
        </p>
      )}

      <div className="scene-timer-buttons">
        {needsTeacherResume ? (
          <TeacherHoldButton
            onConfirm={resumeAfterNoise}
            label={t("session.holdToResume")}
            holdingLabel={t("session.holdingToResume")}
          />
        ) : (
          <button
            className="scene-timer-main"
            type="button"
            onClick={timer.toggle}
            disabled={timer.isComplete}
          >
            {!timer.isComplete && <Icon name={timer.isRunning ? "pause" : "play"} />}
            {/* The timer only shows once a session has begun, so a stopped one is paused. */}
            {timer.isRunning
              ? t("session.pause")
              : timer.isComplete
              ? t("session.complete")
              : t("session.resume")}
          </button>
        )}

        {!timer.isComplete && earnedStarsSoFar > 0 && finishSessionEarly && (
          <button
            className="scene-timer-collect"
            type="button"
            title={t("session.finishEarlyTitle")}
            onClick={finishSessionEarly}
          >
            {t("session.finishEarly", { stars: earnedStarsSoFar })}
          </button>
        )}

        <button
          className="scene-timer-reset"
          type="button"
          aria-label={t("session.reset")}
          title={t("session.reset")}
          onClick={resetTimer}
        >
          <Icon name="reset" />
        </button>
      </div>
    </section>
  );
};

export default TimerControls;
