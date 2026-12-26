import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useTransform,
} from 'framer-motion';
import {
  Award,
  Bug,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Expand,
  ExternalLink,
  Eye,
  FileCheck2,
  GitBranch,
  GraduationCap,
  Hash,
  Info,
  MapPin,
  ServerCog,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const CERT_ICONS = {
  Bug,
  Cpu,
  GitBranch,
  GraduationCap,
  ServerCog,
  ShieldCheck,
  Sparkles,
};

const VISIBLE_OFFSETS = [-2, -1, 0, 1, 2];

function getCarouselMetrics(viewportWidth) {
  const safeWidth = Math.max(Number(viewportWidth) || 1120, 280);
  if (safeWidth < 640) {
    const cardWidth = Math.min(360, Math.max(264, safeWidth - 28));
    return {
      isMobile: true,
      cardWidth,
      stepPx: cardWidth + 24,
    };
  }
  if (safeWidth < 1024) {
    const cardWidth = Math.min(440, Math.round(safeWidth * 0.62));
    return {
      isMobile: false,
      cardWidth,
      stepPx: Math.round(cardWidth * 0.78),
    };
  }
  const cardWidth = Math.min(480, Math.round(safeWidth * 0.44));
  return {
    isMobile: false,
    cardWidth,
    stepPx: Math.round(cardWidth * 0.84),
  };
}

function wrapIndex(index, length) {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

function CarouselCard({
  cert,
  offset,
  stepPx,
  cardWidth,
  dragX,
  isMobile,
  onSelectCenter,
  onOpenModal,
  wasDraggedRef,
}) {
  const isCenter = offset === 0;
  const isEvent = cert.entryType === 'event';
  const isEmblem = cert.imageFit === 'contain';
  const isDocument = cert.imageFit === 'document';
  const yearLabel = cert.date || cert.year;
  const actionLabel = cert.actionLabel || 'View Certificate';
  const CategoryIcon = CERT_ICONS[cert.icon] || null;
  const isParticipatedStatus =
    typeof cert.status === 'string' && cert.status.toUpperCase() === 'PARTICIPATED';

  const x = useTransform(dragX, (latest) => (isCenter ? latest : offset * stepPx + latest));
  const progress = useTransform(dragX, (latest) => {
    const safeStep = Math.max(stepPx, 1);
    return Math.abs(offset + latest / safeStep);
  });

  const scale = useTransform(
    progress,
    [0, 1, 2],
    isMobile ? [1, 0.92, 0.84] : [1, 0.85, 0.74]
  );

  const opacity = useTransform(
    progress,
    [0, 1, 1.85],
    isMobile ? [1, 0.14, 0] : [1, 0.56, 0]
  );

  const filter = useTransform(progress, [0, 1, 2], [
    'brightness(1)',
    'brightness(0.76)',
    'brightness(0.6)',
  ]);

  const openAfterDragCheck = (event, mode) => {
    if (wasDraggedRef.current) {
      if (event) event.stopPropagation();
      wasDraggedRef.current = false;
      return;
    }
    if (event) event.stopPropagation();
    onOpenModal(cert, mode);
  };

  const handleCardClick = () => {
    if (wasDraggedRef.current) {
      wasDraggedRef.current = false;
      return;
    }
    if (!isCenter) {
      onSelectCenter(offset);
      return;
    }
    if (isEvent) {
      onOpenModal(cert, 'details');
    } else if (cert.image || cert.pdfUrl) {
      onOpenModal(cert, 'certificate');
    }
  };

  const handleCardKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleCardClick();
    }
  };

  const isOffstage = Math.abs(offset) > 1 || (isMobile && !isCenter);
  const canPreviewMedia = isEvent || Boolean(cert.image);
  const hasOriginalCertificate =
    cert.certificateAvailable !== false && Boolean(cert.image || cert.pdfUrl);
  const canShowCertificateBtn = hasOriginalCertificate;
  const openInNewTabDirectly = Boolean(cert.openImageInNewTab && cert.image);
  const cardThemeClass = cert.cardTheme ? ` certificate-card-${cert.cardTheme}` : '';

  return (
    <motion.article
      className={`glass-card certificate-card carousel-card${cardThemeClass} ${
        isCenter ? 'carousel-card-active' : 'carousel-card-side'
      }`}
      data-offset={offset}
      data-active-card={isCenter ? 'true' : 'false'}
      style={{
        width: `${cardWidth}px`,
        x,
        scale,
        opacity,
        filter,
        zIndex: isCenter ? 10 : Math.max(1, 5 - Math.abs(offset)),
      }}
      onClick={handleCardClick}
      onKeyDown={handleCardKeyDown}
      role="button"
      tabIndex={isOffstage ? -1 : 0}
      aria-label={
        isCenter
          ? isEvent
            ? `View details for ${cert.title}`
            : `Open full preview for ${cert.title}`
          : `Select ${cert.title}`
      }
      aria-hidden={isOffstage ? 'true' : undefined}
    >
      {cert.image ? (
        <div
          className={`certificate-media${isEmblem ? ' certificate-media-emblem' : ''}${
            isDocument ? ' certificate-media-document' : ''
          }`}
        >
          <img
            src={cert.image}
            alt={cert.imageAlt || `${cert.title} preview`}
            className={`certificate-thumb${isEmblem ? ' certificate-thumb-contain' : ''}${
              isDocument ? ' certificate-thumb-document' : ''
            }`}
            loading="lazy"
            draggable={false}
          />
          {cert.imageBadge ? (
            <span className="certificate-illustration-chip">{cert.imageBadge}</span>
          ) : null}
          {canPreviewMedia ? (
            <button
              type="button"
              className="certificate-preview-pill"
              onClick={(event) =>
                openAfterDragCheck(event, isEvent ? 'details' : 'certificate')
              }
              tabIndex={isOffstage ? -1 : 0}
              aria-label={
                isEvent ? `View Details for ${cert.title}` : `${actionLabel}: ${cert.title}`
              }
            >
              <Expand size={14} />
              <span>{isEvent ? 'Details' : 'Preview'}</span>
            </button>
          ) : null}
        </div>
      ) : null}

      <div className="certificate-body">
        <div className="certificate-meta-row">
          <span className="service-badge certificate-category-badge">
            {CategoryIcon ? <CategoryIcon size={13} aria-hidden="true" /> : null}
            <span>{cert.category || 'Achievement'}</span>
          </span>
          <div className="certificate-meta-badges">
            {yearLabel ? (
              <span className="achievement-year">
                <Calendar size={14} />
                <span>{yearLabel}</span>
              </span>
            ) : null}
            {cert.status ? (
              <span
                className={`certificate-status-badge${
                  isParticipatedStatus ? ' certificate-status-participated' : ''
                }`}
              >
                <CheckCircle2 size={13} />
                <span>{cert.status}</span>
              </span>
            ) : null}
          </div>
        </div>

        <h3 className="certificate-title">{cert.title}</h3>

        <div className="certificate-issuer">
          <Building2 size={15} />
          <span>{cert.organizer || cert.issuer}</span>
        </div>

        {cert.location ? (
          <div className="certificate-location">
            <MapPin size={14} />
            <span>{cert.location}</span>
          </div>
        ) : null}

        {cert.courseName || cert.level || cert.issueDate || cert.certificateCode ? (
          <div className="certificate-details-grid">
            {cert.courseName ? (
              <div className="certificate-detail-item">
                <span className="certificate-detail-label">Course:</span>
                <span className="certificate-detail-value">{cert.courseName}</span>
              </div>
            ) : null}
            {cert.level ? (
              <div className="certificate-detail-item">
                <span className="certificate-detail-label">Level:</span>
                <span className="certificate-detail-value">{cert.level}</span>
              </div>
            ) : null}
            {cert.recipientName ? (
              <div className="certificate-detail-item">
                <span className="certificate-detail-label">Awarded to:</span>
                <span className="certificate-detail-value">{cert.recipientName}</span>
              </div>
            ) : null}
            {cert.issueDate || cert.certificateCode ? (
              <div className="certificate-detail-item">
                {cert.issueDate ? (
                  <>
                    <span className="certificate-detail-label">Issued:</span>
                    <span className="certificate-detail-value">{cert.issueDate}</span>
                  </>
                ) : null}
                {cert.certificateCode ? (
                  <span className="certificate-code-chip">
                    <Hash size={12} />
                    <span>{cert.certificateCode}</span>
                  </span>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}

        {cert.description ? (
          <p className="certificate-desc">{cert.description}</p>
        ) : null}

        {cert.imageNotice ? (
          <p className="certificate-notice">
            <Info size={14} />
            <span>{cert.imageNotice}</span>
          </p>
        ) : null}

        {isEvent || canShowCertificateBtn ? (
          <div className="certificate-card-footer">
            {isEvent ? (
              <button
                type="button"
                className="certificate-details-btn"
                onClick={(event) => openAfterDragCheck(event, 'details')}
                tabIndex={isOffstage ? -1 : 0}
                aria-label={`View Details for ${cert.title}`}
              >
                <Eye size={15} />
                <span>View Details</span>
              </button>
            ) : null}

            {canShowCertificateBtn ? (
              openInNewTabDirectly ? (
                <a
                  href={cert.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certificate-view-btn"
                  onClick={(event) => {
                    if (wasDraggedRef.current) {
                      event.preventDefault();
                      wasDraggedRef.current = false;
                      return;
                    }
                    event.stopPropagation();
                  }}
                  tabIndex={isOffstage ? -1 : 0}
                  aria-label={`${actionLabel} for ${cert.title}`}
                >
                  <ExternalLink size={15} />
                  <span>{actionLabel}</span>
                </a>
              ) : (
                <button
                  type="button"
                  className="certificate-view-btn"
                  onClick={(event) => openAfterDragCheck(event, 'certificate')}
                  tabIndex={isOffstage ? -1 : 0}
                  aria-label={`${actionLabel} for ${cert.title}`}
                >
                  {isEvent ? <FileCheck2 size={15} /> : <Expand size={15} />}
                  <span>{actionLabel}</span>
                </button>
              )
            ) : null}
          </div>
        ) : null}
      </div>
    </motion.article>
  );
}

export function AwardModal({ modalState, onSwitchMode, onClose }) {
  if (!modalState?.cert) return null;

  const { cert, mode } = modalState;
  const isEvent = cert.entryType === 'event';
  const modalYearLabel = cert.date || cert.year;
  const ModalCategoryIcon = CERT_ICONS[cert.icon] || null;
  const isParticipatedStatus =
    typeof cert.status === 'string' && cert.status.toUpperCase() === 'PARTICIPATED';
  const hasOriginalCertificate =
    cert.certificateAvailable !== false && Boolean(cert.image || cert.pdfUrl);

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={cert.title}
    >
      <motion.div
        className="modal-panel certificate-modal-panel"
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close modal preview"
        >
          <X size={18} />
        </button>

        <div
          className="certificate-meta-row"
          style={{ marginBottom: '12px', paddingRight: '44px' }}
        >
          <span className="service-badge certificate-category-badge">
            {ModalCategoryIcon ? <ModalCategoryIcon size={13} aria-hidden="true" /> : null}
            <span>{cert.category}</span>
          </span>
          <div className="certificate-meta-badges">
            {modalYearLabel ? (
              <span className="achievement-year">
                <Calendar size={14} />
                <span>{modalYearLabel}</span>
              </span>
            ) : null}
            {cert.status ? (
              <span
                className={`certificate-status-badge${
                  isParticipatedStatus ? ' certificate-status-participated' : ''
                }`}
              >
                <Award size={13} />
                <span>{cert.status}</span>
              </span>
            ) : null}
          </div>
        </div>

        <h3 className="section-title" style={{ fontSize: '1.5rem', marginBottom: '6px' }}>
          {cert.title}
        </h3>
        <div className="certificate-issuer" style={{ marginBottom: '16px' }}>
          <Building2 size={15} />
          <span>{cert.organizer || cert.issuer}</span>
        </div>

        {mode === 'details' ? (
          <>
            {cert.image ? (
              <div
                className={`certificate-modal-frame${
                  cert.imageFit === 'contain' ? ' certificate-media-emblem' : ''
                }`}
              >
                <img
                  src={cert.image}
                  alt={cert.imageAlt || `${cert.title} visual preview`}
                  className={
                    cert.imageFit === 'contain'
                      ? 'certificate-modal-img-contain'
                      : 'certificate-modal-img'
                  }
                />
              </div>
            ) : null}

            <div className="certificate-details-grid" style={{ marginTop: '16px' }}>
              <div className="certificate-detail-item">
                <span className="certificate-detail-label">Event:</span>
                <span className="certificate-detail-value">{cert.event || cert.title}</span>
              </div>
              <div className="certificate-detail-item">
                <span className="certificate-detail-label">Category:</span>
                <span className="certificate-detail-value">{cert.category}</span>
              </div>
              <div className="certificate-detail-item">
                <span className="certificate-detail-label">Organizer:</span>
                <span className="certificate-detail-value">
                  {cert.organizer || cert.issuer}
                </span>
              </div>
              {cert.location ? (
                <div className="certificate-detail-item">
                  <span className="certificate-detail-label">Location:</span>
                  <span className="certificate-detail-value">{cert.location}</span>
                </div>
              ) : null}
              <div className="certificate-detail-item">
                <span className="certificate-detail-label">Achievement:</span>
                <span className="certificate-detail-value">
                  {cert.achievement || cert.status}
                </span>
              </div>
            </div>

            {cert.description ? (
              <p className="certificate-desc" style={{ marginTop: '14px' }}>
                {cert.description}
              </p>
            ) : null}

            {cert.imageNotice ? (
              <p className="certificate-notice" style={{ marginTop: '12px' }}>
                <Info size={14} />
                <span>{cert.imageNotice}</span>
              </p>
            ) : null}

            <div className="certificate-modal-actions">
              {hasOriginalCertificate ? (
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => onSwitchMode('certificate')}
                >
                  <FileCheck2 size={16} />
                  <span>View Certificate</span>
                </button>
              ) : null}
              <button
                type="button"
                className={hasOriginalCertificate ? 'btn-secondary' : 'btn-primary'}
                onClick={onClose}
              >
                <span>Close Details</span>
              </button>
            </div>
          </>
        ) : hasOriginalCertificate ? (
          <>
            <div
              className={`certificate-modal-frame${
                cert.imageFit === 'contain' ? ' certificate-media-emblem' : ''
              }`}
            >
              <img
                src={cert.image}
                alt={cert.imageAlt || `${cert.title} full preview`}
                className={
                  cert.imageFit === 'contain'
                    ? 'certificate-modal-img-contain'
                    : 'certificate-modal-img'
                }
              />
            </div>

            {cert.courseName ||
            cert.level ||
            cert.issueDate ||
            cert.certificateCode ? (
              <div className="certificate-details-grid" style={{ marginTop: '14px' }}>
                {cert.courseName ? (
                  <div className="certificate-detail-item">
                    <span className="certificate-detail-label">Course Name:</span>
                    <span className="certificate-detail-value">{cert.courseName}</span>
                  </div>
                ) : null}
                {cert.level ? (
                  <div className="certificate-detail-item">
                    <span className="certificate-detail-label">Level:</span>
                    <span className="certificate-detail-value">{cert.level}</span>
                  </div>
                ) : null}
                {cert.recipientName ? (
                  <div className="certificate-detail-item">
                    <span className="certificate-detail-label">Recipient:</span>
                    <span className="certificate-detail-value">{cert.recipientName}</span>
                  </div>
                ) : null}
                {cert.issueDate ? (
                  <div className="certificate-detail-item">
                    <span className="certificate-detail-label">Issue Date:</span>
                    <span className="certificate-detail-value">{cert.issueDate}</span>
                  </div>
                ) : null}
                {cert.certificateCode ? (
                  <div className="certificate-detail-item">
                    <span className="certificate-detail-label">Certificate Code:</span>
                    <span className="certificate-code-chip">
                      <Hash size={12} />
                      <span>{cert.certificateCode}</span>
                    </span>
                  </div>
                ) : null}
              </div>
            ) : null}

            {cert.description ? (
              <p className="certificate-desc" style={{ marginTop: '14px' }}>
                {cert.description}
              </p>
            ) : null}

            <div className="certificate-modal-actions">
              {cert.pdfUrl ? (
                <a
                  href={cert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <span>Open Original PDF</span>
                  <ExternalLink size={16} />
                </a>
              ) : null}
              {cert.image ? (
                <a
                  href={cert.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cert.pdfUrl ? 'btn-secondary' : 'btn-primary'}
                >
                  <span>Open Full Certificate Image</span>
                  <ExternalLink size={16} />
                </a>
              ) : null}
            </div>
          </>
        ) : (
          <div className="certificate-unavailable-box">
            <div className="certificate-unavailable-icon" aria-hidden="true">
              <FileCheck2 size={26} />
            </div>
            <h4>Original Certificate Not Available Yet</h4>
            <p>
              {cert.certificateUnavailableMessage ||
                'No original certificate has been uploaded for this event yet. Only authentic certificates provided directly will be displayed here.'}
            </p>
            <div className="certificate-details-grid" style={{ width: '100%', textAlign: 'left' }}>
              <div className="certificate-detail-item">
                <span className="certificate-detail-label">Event:</span>
                <span className="certificate-detail-value">{cert.event || cert.title}</span>
              </div>
              <div className="certificate-detail-item">
                <span className="certificate-detail-label">Organizer:</span>
                <span className="certificate-detail-value">
                  {cert.organizer || cert.issuer}
                </span>
              </div>
              <div className="certificate-detail-item">
                <span className="certificate-detail-label">Status:</span>
                <span className="certificate-detail-value">
                  {cert.achievement || cert.status}
                </span>
              </div>
            </div>
            <div className="certificate-modal-actions" style={{ justifyContent: 'center' }}>
              {isEvent ? (
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => onSwitchMode('details')}
                >
                  <Eye size={16} />
                  <span>View Event Details</span>
                </button>
              ) : null}
              <button type="button" className="btn-secondary" onClick={onClose}>
                <span>Close</span>
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export function Awards() {
  const certificates = Array.isArray(portfolioData.certificates) ? portfolioData.certificates : [];
  const count = certificates.length;

  const [trackIndex, setTrackIndex] = useState(0);
  const [modalState, setModalState] = useState(null);
  const [viewportWidth, setViewportWidth] = useState(1120);
  const [isDragging, setIsDragging] = useState(false);

  const viewportRef = useRef(null);
  const dragX = useMotionValue(0);
  const animRef = useRef(null);
  const dragSessionRef = useRef(null);
  const wasDraggedRef = useRef(false);
  const dragResetTimerRef = useRef(null);

  const activeIndex = wrapIndex(trackIndex, count);
  const { isMobile, cardWidth, stepPx } = getCarouselMetrics(viewportWidth);

  const handleOpenModal = useCallback((cert, mode = 'details') => {
    if (!cert) return;
    setModalState({ cert, mode });
  }, []);

  useEffect(() => {
    const node = viewportRef.current;
    if (!node) return undefined;

    const measure = () => {
      const nextWidth = node.getBoundingClientRect().width;
      if (nextWidth > 0) setViewportWidth(nextWidth);
    };

    measure();
    if (typeof ResizeObserver === 'function') {
      const observer = new ResizeObserver(measure);
      observer.observe(node);
      return () => observer.disconnect();
    }
    window.addEventListener('resize', measure, { passive: true });
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    if (!modalState) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setModalState(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalState]);

  useEffect(
    () => () => {
      if (animRef.current) animRef.current.stop();
      if (dragResetTimerRef.current) clearTimeout(dragResetTimerRef.current);
    },
    []
  );

  const animateBackToCenter = useCallback(() => {
    if (animRef.current) animRef.current.stop();
    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      dragX.set(0);
      return;
    }

    animRef.current = animate(dragX, 0, {
      type: 'spring',
      stiffness: 290,
      damping: 30,
      mass: 0.88,
    });
  }, [dragX]);

  const stepBy = useCallback(
    (delta) => {
      if (!delta || count <= 1) {
        animateBackToCenter();
        return;
      }
      if (animRef.current) animRef.current.stop();
      const currentDrag = dragX.get();
      setTrackIndex((prev) => prev + delta);
      dragX.set(currentDrag + delta * stepPx);
      animateBackToCenter();
    },
    [animateBackToCenter, count, dragX, stepPx]
  );

  const goToIndex = useCallback(
    (targetIndex) => {
      if (count <= 1) return;
      let delta = wrapIndex(targetIndex, count) - activeIndex;
      if (delta > count / 2) delta -= count;
      if (delta < -count / 2) delta += count;
      if (delta !== 0) stepBy(delta);
    },
    [activeIndex, count, stepBy]
  );

  useEffect(() => {
    const clearDragState = () => {
      dragSessionRef.current = null;
      setIsDragging(false);
    };

    const handlePointerMove = (event) => {
      const session = dragSessionRef.current;
      if (!session || event.pointerId !== session.pointerId) return;

      const dx = event.clientX - session.startX;
      const dy = event.clientY - session.startY;

      if (session.mode === 'pending') {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        if (Math.abs(dy) > Math.abs(dx)) {
          clearDragState();
          return;
        }
        session.mode = 'horizontal';
        wasDraggedRef.current = true;
        setIsDragging(true);
      }

      if (session.mode === 'horizontal') {
        const now = performance.now();
        const elapsed = Math.max(now - session.lastTime, 1);
        session.velocityX = ((event.clientX - session.lastX) / elapsed) * 1000;
        session.lastX = event.clientX;
        session.lastTime = now;

        const maxShift = stepPx * 1.15;
        const clamped = Math.max(-maxShift, Math.min(maxShift, session.startOffset + dx));
        dragX.set(clamped);
      }
    };

    const handlePointerUp = (event) => {
      const session = dragSessionRef.current;
      if (!session || event.pointerId !== session.pointerId) return;

      const wasHorizontal = session.mode === 'horizontal';
      const velocityX = session.velocityX;
      clearDragState();

      if (dragResetTimerRef.current) clearTimeout(dragResetTimerRef.current);
      if (wasDraggedRef.current) {
        dragResetTimerRef.current = setTimeout(() => {
          wasDraggedRef.current = false;
        }, 80);
      }

      if (!wasHorizontal) return;

      const currentDrag = dragX.get();
      const distanceThreshold = Math.min(72, stepPx * 0.22);
      const velocityThreshold = 340;

      if (currentDrag <= -distanceThreshold || velocityX <= -velocityThreshold) {
        stepBy(1);
      } else if (currentDrag >= distanceThreshold || velocityX >= velocityThreshold) {
        stepBy(-1);
      } else {
        animateBackToCenter();
      }
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [animateBackToCenter, dragX, stepBy, stepPx]);

  const handleStagePointerDown = (event) => {
    if (count <= 1) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    if (animRef.current) animRef.current.stop();
    if (dragResetTimerRef.current) clearTimeout(dragResetTimerRef.current);
    wasDraggedRef.current = false;

    dragSessionRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startOffset: dragX.get(),
      lastX: event.clientX,
      lastTime: performance.now(),
      velocityX: 0,
      mode: 'pending',
    };
  };

  const handleCarouselKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepBy(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepBy(1);
    }
  };

  if (count === 0) return null;

  const activeCert = certificates[activeIndex];

  return (
    <section id="awards" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Awards & Certifications"
          title="Recognition &"
          highlight="Continuous Learning"
          subtitle="Interactive showcase of verified course certifications, workshops, and technical event participation."
        />

        <div
          className="awards-carousel-shell"
          role="region"
          aria-roledescription="carousel"
          aria-label="Awards and Certifications carousel"
          onKeyDown={handleCarouselKeyDown}
        >
          <span className="sr-only" aria-live="polite">
            {`Showing ${activeIndex + 1} of ${count}: ${activeCert?.title || ''}`}
          </span>

          {count > 1 ? (
            <button
              type="button"
              className="carousel-arrow-btn carousel-arrow-prev"
              onClick={() => stepBy(-1)}
              aria-label="Previous certificate"
            >
              <ChevronLeft size={21} />
            </button>
          ) : null}

          <div
            ref={viewportRef}
            className={`awards-carousel-viewport${isDragging ? ' is-dragging' : ''}`}
            onPointerDown={handleStagePointerDown}
          >
            <div className="awards-carousel-stage">
              {VISIBLE_OFFSETS.map((offset) => {
                if (count === 1 && offset !== 0) return null;
                const virtualIndex = trackIndex + offset;
                const cert = certificates[wrapIndex(virtualIndex, count)];

                return (
                  <CarouselCard
                    key={virtualIndex}
                    cert={cert}
                    offset={offset}
                    stepPx={stepPx}
                    cardWidth={cardWidth}
                    dragX={dragX}
                    isMobile={isMobile}
                    onSelectCenter={stepBy}
                    onOpenModal={handleOpenModal}
                    wasDraggedRef={wasDraggedRef}
                  />
                );
              })}
            </div>
          </div>

          {count > 1 ? (
            <button
              type="button"
              className="carousel-arrow-btn carousel-arrow-next"
              onClick={() => stepBy(1)}
              aria-label="Next certificate"
            >
              <ChevronRight size={21} />
            </button>
          ) : null}

          {count > 1 ? (
            <div className="awards-carousel-controls">
              <button
                type="button"
                className="carousel-arrow-btn carousel-arrow-inline"
                onClick={() => stepBy(-1)}
                aria-label="Previous certificate"
              >
                <ChevronLeft size={18} />
              </button>

              <div className="carousel-dots" role="tablist" aria-label="Select certificate slide">
                {certificates.map((cert, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={cert.id || cert.title}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View ${cert.title}`}
                      className={`carousel-dot${isActive ? ' active' : ''}`}
                      onClick={() => goToIndex(idx)}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                className="carousel-arrow-btn carousel-arrow-inline"
                onClick={() => stepBy(1)}
                aria-label="Next certificate"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          ) : null}
        </div>
      </div>

      <AnimatePresence>
        {modalState ? (
          <AwardModal
            modalState={modalState}
            onSwitchMode={(nextMode) =>
              setModalState((prev) => (prev ? { ...prev, mode: nextMode } : null))
            }
            onClose={() => setModalState(null)}
          />
        ) : null}
      </AnimatePresence>
    </section>
  );
}
