import { FRAMES, type FrameId } from "../config/site";

interface Props {
  value: FrameId;
  onChange: (id: FrameId) => void;
}

export function FramePicker({ value, onChange }: Props) {
  return (
    <div className="frames">
      <h2 className="tag tag-small">Frame</h2>
      <div className="frame-row">
        {FRAMES.map((frame) => (
          <button
            type="button"
            key={frame.id}
            className={`frame-option${frame.id === value ? " is-active" : ""}`}
            aria-pressed={frame.id === value}
            onClick={() => onChange(frame.id)}
          >
            <span className="swatch" style={{ background: frame.band }} aria-hidden="true">
              <span className="swatch-dot" style={{ background: frame.accent }} />
            </span>
            {frame.name}
          </button>
        ))}
      </div>
    </div>
  );
}
