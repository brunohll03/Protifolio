import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import { useEffect, useRef, useState } from 'react';
import { ImagePlus, ArrowUpRight } from 'lucide-react';
import { careerMilestones } from '@/data/career';

const groupWidth = 260;
const groupGap = 60;
const waveCenter = 300;
const waveAmplitude = 36;
const waveOverscan = groupWidth;

const careerYears = [...new Set(careerMilestones.map(milestone => milestone.year))].map(year => ({
  year,
  milestones: careerMilestones.filter(milestone => milestone.year === year),
}));

if (!careerYears.some(({ year }) => year === '2027')) {
  careerYears.push({ year: '2027', milestones: [] });
}

function makeSinePath(width: number, scrollLeft: number) {
  const stride = groupWidth + groupGap;
  const points: string[] = [];

  for (let x = 0; x <= width; x += 4) {
    const timelineX = x + scrollLeft - waveOverscan;
    const phase = ((timelineX - groupWidth / 2) / stride) * (Math.PI / 2);
    const y = waveCenter + waveAmplitude * Math.sin(phase);
    points.push(`${x},${y.toFixed(1)}`);
  }

  return `M ${points.join(' L ')}`;
}

export function CareerTimeline() {
  const timelineWidth = careerYears.length * groupWidth + (careerYears.length - 1) * groupGap;
  const timelineScrollRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ pointerId: number; startX: number; startScrollLeft: number; moved: boolean } | null>(null);
  const [waveViewportWidth, setWaveViewportWidth] = useState(timelineWidth);
  const [waveScrollLeft, setWaveScrollLeft] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const element = timelineScrollRef.current;
    if (!element) return;

    const updateWidth = () => setWaveViewportWidth(Math.max(1, element.clientWidth));
    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const waveWidth = waveViewportWidth + waveOverscan * 2;
  const sinePath = makeSinePath(waveWidth, waveScrollLeft);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: event.currentTarget.scrollLeft,
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    event.preventDefault();
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const delta = event.clientX - drag.startX;
    if (Math.abs(delta) > 3) {
      drag.moved = true;
      setIsDragging(true);
    }
    if (drag.moved) {
      event.currentTarget.scrollLeft = drag.startScrollLeft - delta;
      event.preventDefault();
    }
  };

  const finishPointerDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    dragRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setIsDragging(false);
  };

  return <section id="trajetoria" className="section career-section">
    <div className="section-heading">
      <div>
        <span className="eyebrow"><span>02 /</span> UMA JORNADA EM CONSTRUÇÃO</span>
        <h2>Minha trajetória.</h2>
      </div>
    </div>
    <div
      className={`timeline-scroll${isDragging ? ' timeline-scroll--dragging' : ''}`}
      ref={timelineScrollRef}
      onScroll={event => setWaveScrollLeft(event.currentTarget.scrollLeft)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishPointerDrag}
      onPointerCancel={finishPointerDrag}
      onLostPointerCapture={finishPointerDrag}
      role="region"
      aria-label="Linha do tempo da minha trajetória. Arraste com o mouse ou deslize para os lados."
      tabIndex={0}
    >
      <div className="timeline-wave-viewport" style={{ width: `${waveViewportWidth}px` }} aria-hidden="true">
        <svg
          className="timeline-wave"
          viewBox={`0 0 ${waveWidth} 660`}
          style={{ left: `${-waveOverscan}px`, width: `${waveWidth}px` }}
          preserveAspectRatio="none"
        >
          <path id="timeline-walk-route" d={sinePath} />
          <g className="timeline-walker timeline-walker--bug">
            <image href="/images/bug-cursor.svg" x="-12" y="-12" width="24" height="24" />
            <animateMotion dur="27s" begin="-3s" repeatCount="indefinite" rotate="auto">
              <mpath href="#timeline-walk-route" />
            </animateMotion>
          </g>
          <g className="timeline-walker timeline-walker--ant" fill="none" stroke="#263241" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M-5 0H5M-1-2l-4-5M1-2l4-5M-1 2l-4 5M1 2l4 5M7-1l4-4M7 1l4 4" />
            <ellipse cx="-5" cy="0" rx="2.8" ry="2.3" fill="#263241" />
            <circle cx="0" cy="0" r="2.1" fill="#374151" />
            <ellipse cx="5" cy="0" rx="3" ry="2.7" fill="#263241" />
            <animateMotion dur="21s" begin="-7s" repeatCount="indefinite" rotate="auto">
              <mpath href="#timeline-walk-route" />
            </animateMotion>
          </g>
          <g className="timeline-walker timeline-walker--bug">
            <image href="/images/bug-cursor.svg" x="-9" y="-9" width="18" height="18" />
            <animateMotion dur="34s" begin="-19s" repeatCount="indefinite" rotate="auto">
              <mpath href="#timeline-walk-route" />
            </animateMotion>
          </g>
          <g className="timeline-walker timeline-walker--ant" fill="none" stroke="#263241" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
            <path d="M-5 0H5M-1-2l-4-5M1-2l4-5M-1 2l-4 5M1 2l4 5M7-1l4-4M7 1l4 4" />
            <ellipse cx="-5" cy="0" rx="2.8" ry="2.3" fill="#263241" />
            <circle cx="0" cy="0" r="2.1" fill="#374151" />
            <ellipse cx="5" cy="0" rx="3" ry="2.7" fill="#263241" />
            <animateMotion dur="29s" begin="-15s" repeatCount="indefinite" rotate="auto">
              <mpath href="#timeline-walk-route" />
            </animateMotion>
          </g>
          <g className="timeline-walker timeline-walker--ant" fill="none" stroke="#263241" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
            <path d="M-5 0H5M-1-2l-4-5M1-2l4-5M-1 2l-4 5M1 2l4 5M7-1l4-4M7 1l4 4" />
            <ellipse cx="-5" cy="0" rx="2.8" ry="2.3" fill="#263241" />
            <circle cx="0" cy="0" r="2.1" fill="#374151" />
            <ellipse cx="5" cy="0" rx="3" ry="2.7" fill="#263241" />
            <animateMotion dur="32s" begin="-25s" repeatCount="indefinite" rotate="auto">
              <mpath href="#timeline-walk-route" />
            </animateMotion>
          </g>
        </svg>
      </div>
      <div className="timeline" style={{ width: `${timelineWidth}px` }}>
        {careerYears.map((yearGroup, groupIndex) => {
          const waveY = waveCenter + waveAmplitude * Math.sin(groupIndex * Math.PI / 2);

          return <div className="timeline-year-group" key={yearGroup.year}>
            <div className="career-year-node" style={{ '--wave-y': `${waveY}px` } as CSSProperties}>
              <span className="timeline-dot" />
              <div className="career-year-label">
                <span>{yearGroup.year}</span>
              </div>
            </div>
            {yearGroup.milestones.map((milestone, itemIndex) => {
              const side = yearGroup.milestones.length > 1
                ? itemIndex === 0 ? 'above' : 'below'
                : groupIndex % 2 === 0 ? 'above' : 'below';
              const cardTop = side === 'above' ? 8 : waveY + 52;

              return <article
                className={`career-card career-card--${side}`}
                key={`${milestone.year}-${milestone.title}`}
                style={{ top: `${cardTop}px` }}
              >
                <div className="career-photo">
                  {milestone.photo ? <img
                    src={milestone.photo}
                    className={milestone.photoFit === 'contain' ? 'career-photo-image--contain' : undefined}
                    style={milestone.photoBackground ? { backgroundColor: milestone.photoBackground } : undefined}
                    alt={milestone.photoAlt ?? `Marco da carreira em ${milestone.year}`}
                    loading="lazy"
                    draggable={false}
                  /> : <>
                    <ImagePlus size={25} strokeWidth={1.3} />
                    <span>Sua foto de {milestone.year}</span>
                    <small>Um registro desse momento</small>
                    <span className="photo-corner">0{groupIndex + 1}</span>
                  </>}
                </div>
                <div className={milestone.description ? 'career-content' : 'career-content career-content--no-description'}>
                  {milestone.label && <span className="career-label">{milestone.label}</span>}
                  <h3>{milestone.title}<ArrowUpRight size={15} /></h3>
                  {milestone.subtitle && <p className="career-subtitle">{milestone.subtitle}</p>}
                  {milestone.description && <p>{milestone.description}</p>}
                  {milestone.tags.length > 0 && <div className="career-tags">{milestone.tags.map(tag => <span key={tag}>{tag}</span>)}</div>}
                </div>
              </article>;
            })}
          </div>;
        })}
      </div>
    </div>
    <p className="timeline-note">Arraste com o mouse ou deslize para acompanhar minha trajetória.</p>
  </section>;
}
