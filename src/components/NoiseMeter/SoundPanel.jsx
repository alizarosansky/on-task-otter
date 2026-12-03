import { useState } from "react";
import NoiseScale from "./NoiseScale";
import Icon from "../Icon/Icon";
import { useTranslation } from "../../i18n";
import { MAX_SOUND_THRESHOLD, MIN_SOUND_THRESHOLD } from "../../data/activities";

// During a session the sound meter sits in a corner of the otter's room. A
// teacher can adjust the mode or drag the volume limit slider live without
// pausing the timer, or fold the panel away to a single button.
const SoundPanel = ({ noise }) => {
  const { t } = useTranslation();
  const {
    noiseMessage,
    noiseTone,
    expectation,
    microphone,
    activity,
    activities,
    trackSound,
    setSoundThreshold,
    switchLiveSoundMode,
  } = noise;
  const [showSoundBar, setShowSoundBar] = useState(true);

  if (!showSoundBar) {
    return (
      <div className="scene-sound scene-sound-folded">
        <button
          className="scene-icon-button"
          type="button"
          aria-label={t("noise.showBar")}
          data-tooltip={t("noise.showBar")}
          onClick={() => setShowSoundBar(true)}
        >
          <Icon name="mic" />
        </button>
      </div>
    );
  }

  const activeMode = trackSound ? activity : "off";

  return (
    <section className="scene-sound" aria-label={t("noise.classroomSound")}>
      <header className="scene-sound-heading">
        <i className={`status-dot ${trackSound ? noiseTone : "neutral"}`} aria-hidden="true" />
        <b>{trackSound ? noiseMessage : t("noise.turnOn")}</b>
        <button
          className="scene-sound-button"
          type="button"
          aria-label={t("noise.hideBar")}
          title={t("noise.hideBar")}
          onClick={() => setShowSoundBar(false)}
        >
          <Icon name="eyeOff" />
        </button>
      </header>

      {trackSound && (
        <NoiseScale microphone={microphone} noiseTone={noiseTone} goal={expectation.threshold} />
      )}

      <div className="live-sound-controls">
        <div className="live-sound-modes" role="group" aria-label={t("noise.acceptableVolume")}>
          {Object.keys(activities).map((id) => (
            <button
              key={id}
              type="button"
              className={activeMode === id ? "selected" : ""}
              aria-pressed={activeMode === id}
              onClick={() => switchLiveSoundMode(id)}
            >
              {id === "independent" ? "Silent" : t(`activity.${id}.label`)}
            </button>
          ))}
          <button
            type="button"
            className={activeMode === "off" ? "selected" : ""}
            aria-pressed={activeMode === "off"}
            onClick={() => switchLiveSoundMode("off")}
          >
            {t("session.off")}
          </button>
        </div>

        {trackSound && (
          <label className="live-sound-slider">
            <span>{t("noise.liveLimit")}: <b>{expectation.threshold}%</b></span>
            <input
              type="range"
              min={MIN_SOUND_THRESHOLD}
              max={MAX_SOUND_THRESHOLD}
              value={expectation.threshold}
              onChange={(event) => setSoundThreshold(activity, Number(event.target.value))}
            />
          </label>
        )}
      </div>

      {trackSound && microphone.status === "denied" && <p className="help-text">{t("noise.denied")}</p>}
      {trackSound && microphone.status === "missing" && <p className="help-text">{t("noise.missing")} {t("noise.missingSetup")}</p>}
      {trackSound && microphone.status === "unsupported" && <p className="help-text">{t("noise.unsupported")}</p>}
    </section>
  );
};

export default SoundPanel;
