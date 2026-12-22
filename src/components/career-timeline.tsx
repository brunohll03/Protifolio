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
          <g className="timeline-walker timeline-walker--ant" fill="none" stroke="#263241" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M-5 0H5M-1-2l-4-5M1-2l4-5M-1 2l-4 5M1 2l4 5M7-1l4-4M7 1l4 4" />
            <ellipse cx="-5" cy="0" rx="2.8" ry="2.3" fill="#263241" />
            <circle cx="0" cy="0" r="2.1" fill="#374151" />
            <ellipse cx="5" cy="0" rx="3" ry="2.7" fill="#263241" />
            <animateMotion dur="21s" begin="-7s" repeatCount="indefinite" rotate="auto">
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
          <g className="timeline-walker timeline-walker--caterpillar" stroke="#438b58" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M-5-2l-2-4M-2-3l-1-4M4-2l2-4M7-1l3-3M-5 2l-1 3M-1 3l-1 3M3 3l1 3M7 2l2 3" fill="none" />
            <circle cx="-5" cy="0" r="2.5" fill="#9bcf72" />
            <circle cx="-1.5" cy="0.2" r="2.7" fill="#7fbd63" />
            <circle cx="2" cy="0" r="2.8" fill="#68ad5a" />
            <circle cx="5.8" cy="-0.2" r="3" fill="#4e9853" />
            <circle cx="6.8" cy="-1" r="0.45" fill="#173d2b" stroke="none" />
            <animateMotion dur="39s" begin="-11s" repeatCount="indefinite" rotate="auto">
              <mpath href="#timeline-walk-route" />
            </animateMotion>
          </g>
          <g className="timeline-walker timeline-walker--grasshopper" transform="scale(1.35)" fill="none" stroke="#245b35" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M-3 1l-6 6 5-1 5-4M1 1l5 6 3 0M-1 1l-1 5 3 1M3 1l2 4 3 0M4-2l4-5M5-1l6-3" />
            <ellipse cx="0" cy="0" rx="4.4" ry="2.6" fill="#8fc65b" />
            <path d="M-2-1Q1-4 4-2" stroke="#d8ee9b" strokeWidth="1" />
            <circle cx="4.8" cy="-1" r="2.3" fill="#5f9b42" />
            <circle cx="5.5" cy="-1.5" r=".5" fill="#102d1a" stroke="none" />
            <animateMotion dur="46s" begin="-33s" repeatCount="indefinite" rotate="auto">
              <mpath href="#timeline-walk-route" />
            </animateMotion>
          </g>
          <g className="timeline-walker timeline-walker--worm" transform="scale(1.2)" fill="none" stroke="#a8434a" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M-8 0C-8-4-5-4-4 0S0 4 1 0 5-4 6 0Q7 2 9 0" />
            <path d="M-5-1.7v3.4M-1-1.4v2.8M3-1.5v3M6.5-1v2" stroke="#f3b0a0" strokeWidth=".8" />
            <circle cx="8.5" cy="-1.2" r=".55" fill="#592b35" stroke="none" />
            <animateMotion dur="41s" begin="-8s" repeatCount="indefinite" rotate="auto">
              <mpath href="#timeline-walk-route" />
            </animateMotion>
          </g>
          <g className="timeline-walker timeline-walker--spider" transform="scale(1.1)" fill="none" stroke="#344256" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
            <path d="M-3-1L-6-5-10-6M-4 0L-8-2-11-2M-4 1L-8 3-10 6M-2 2L-4 6-7 8M0-1L2-5 5-7M1 0L5-3 9-4M1 1L5 3 8 6M0 2L2 6 5 8" />
            <ellipse cx="-2.5" cy="0" rx="3.4" ry="2.7" fill="#475569" />
            <circle cx="2.3" cy="0" r="2.4" fill="#263449" />
            <circle cx="3.2" cy="-0.8" r=".45" fill="#ef4444" stroke="none" />
            <circle cx="3.2" cy="0.8" r=".45" fill="#ef4444" stroke="none" />
            <animateMotion dur="38s" begin="-27s" repeatCount="indefinite" rotate="auto">
              <mpath href="#timeline-walk-route" />
            </animateMotion>
          </g>
          <g className="timeline-walker timeline-walker--mosquito" transform="scale(1.15)" fill="none" stroke="#52677f" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M-1-1C-5-7-12-8-11-5-10-2-5-1-1 0Z" fill="#dbeafe" stroke="#91a8c3" />
            <path d="M0-1C0-8 5-10 6-7 7-4 4-2 1 0Z" fill="#e9d5ff" stroke="#aa91c5" />
            <path d="M-2 0L-7-1-13 0M0 0L11-1M0 1L-4 5-9 7M0 1L-1 6-4 8M1 1L5 5 10 7M-1-1L-4-4-7-5M0-1L4-4 8-5M1 0L7 2 12 2" />
            <ellipse cx="-5" cy="0" rx="4.2" ry="1.5" fill="#9aa9bb" />
            <circle cx="1.5" cy="-0.2" r="1.8" fill="#64748b" />
            <circle cx="2.1" cy="-0.8" r=".4" fill="#172033" stroke="none" />
            <animateMotion dur="53s" begin="-39s" repeatCount="indefinite" rotate="auto">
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
              const side =
                yearGroup.year === '2025' && milestone.subtitle === 'CPqD' ? 'above'
                  : yearGroup.year === '2026' && milestone.subtitle === 'PUC Campinas' ? 'below'
                    : yearGroup.milestones.length > 1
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
