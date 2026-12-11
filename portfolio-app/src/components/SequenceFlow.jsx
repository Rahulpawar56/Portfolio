import { useEffect, useId, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { cn } from '../utils/cn';
import './SequenceFlow.css';

const PLAY_INTERVAL_MS = 2600;

/**
 * Interactive sequence diagram.
 * lanes: [{ id, label }]
 * steps: [{ from, to, label, title, detail }]
 */
export function SequenceFlow({ title, lanes, steps }) {
  const [active, setActive] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const tabRefs = useRef([]);
  const detailRef = useRef(null);
  const lanesRef = useRef(null);
  const baseId = useId();
  const laneIndex = Object.fromEntries(lanes.map((lane, i) => [lane.id, i]));
  const laneLabel = Object.fromEntries(lanes.map((lane) => [lane.id, lane.label]));

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => {
      setActive((current) => {
        if (current >= steps.length - 1) {
          setIsPlaying(false);
          return current;
        }
        return current + 1;
      });
    }, PLAY_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPlaying, steps.length]);

  const select = (index, { focus = false } = {}) => {
    const next = Math.max(0, Math.min(steps.length - 1, index));
    setActive(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  const togglePlay = () => {
    if (!isPlaying && active >= steps.length - 1) setActive(0);
    setIsPlaying((playing) => !playing);
  };

  const onKeyDown = (e) => {
    const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (e.key in keys) {
      e.preventDefault();
      setIsPlaying(false);
      select(active + keys[e.key], { focus: true });
    } else if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      setIsPlaying(false);
      select(e.key === 'Home' ? 0 : steps.length - 1, { focus: true });
    }
  };

  const step = steps[active];
  const activeLanes = new Set([step.from, step.to]);

  return (
    <figure className="seq" style={{ '--lanes': lanes.length }}>
      <figcaption className="seq-caption">
        <span className="seq-title">{title}</span>
        <span className="seq-controls">
          <button
            type="button"
            className="icon-btn"
            onClick={() => {
              setIsPlaying(false);
              select(active - 1);
            }}
            disabled={active === 0}
            aria-label="Previous step"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            className="btn btn-ghost seq-play"
            onClick={togglePlay}
            aria-pressed={isPlaying}
          >
            {isPlaying ? <Pause size={15} /> : <Play size={15} />}
            {isPlaying ? 'Pause' : active >= steps.length - 1 ? 'Replay' : 'Play flow'}
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={() => {
              setIsPlaying(false);
              select(active + 1);
            }}
            disabled={active === steps.length - 1}
            aria-label="Next step"
          >
            <ChevronRight size={18} />
          </button>
        </span>
      </figcaption>

      <div className="seq-diagram">
        <div ref={lanesRef} className="seq-lanes" aria-hidden="true">
          {lanes.map((lane) => (
            <div key={lane.id} className={cn('seq-lane', activeLanes.has(lane.id) && 'is-active')}>
              <span className="seq-lane-label">{lane.label}</span>
            </div>
          ))}
        </div>

        <div
          className="seq-steps"
          role="tablist"
          aria-orientation="vertical"
          aria-label={`${title} steps`}
          onKeyDown={onKeyDown}
        >
          {steps.map((s, i) => {
            const fromIdx = laneIndex[s.from];
            const toIdx = laneIndex[s.to];
            const start = Math.min(fromIdx, toIdx);
            const end = Math.max(fromIdx, toIdx);
            const isSelf = fromIdx === toIdx;
            const direction = isSelf ? 'self' : toIdx > fromIdx ? 'right' : 'left';
            const isActive = i === active;

            return (
              <button
                key={s.title}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${i}`}
                aria-selected={isActive}
                aria-controls={`${baseId}-panel`}
                tabIndex={isActive ? 0 : -1}
                className={cn('seq-step', isActive && 'is-active', i < active && 'is-done')}
                onClick={() => {
                  setIsPlaying(false);
                  select(i);
                  // In the narrow (list) layout the detail sits below the steps; bring it into view.
                  const isListLayout =
                    lanesRef.current && getComputedStyle(lanesRef.current).display === 'none';
                  if (isListLayout) {
                    requestAnimationFrame(() =>
                      detailRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }),
                    );
                  }
                }}
              >
                <span className="seq-step-index" aria-hidden="true">
                  {i + 1}
                </span>
                <span
                  className={cn('seq-arrow', `seq-arrow--${direction}`)}
                  // Column 1 holds the step number, so lane n sits in grid column n + 2.
                  style={{ gridColumn: `${start + 2} / ${end + 3}`, '--cols': end - start + 1 }}
                >
                  <span className="seq-arrow-label">{s.label}</span>
                </span>
                <span className="seq-step-mobile">
                  <span className="seq-step-route">
                    {laneLabel[s.from]}
                    {isSelf ? '' : ` → ${laneLabel[s.to]}`}
                  </span>
                  <span className="seq-step-text">{s.label}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        ref={detailRef}
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
        className="seq-detail"
        aria-live={isPlaying ? 'off' : 'polite'}
      >
        <p className="seq-detail-count">
          Step {active + 1} of {steps.length}
        </p>
        <h4 className="seq-detail-title">{step.title}</h4>
        <p className="seq-detail-body">{step.detail}</p>
      </div>
    </figure>
  );
}

export default SequenceFlow;
