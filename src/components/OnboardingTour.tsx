import React, { useEffect, useState, useRef, useCallback } from 'react';
import {
  Sparkles,
  X,
  ChevronRight,
  ChevronLeft,
  PlayCircle,
  Lightbulb,
  CheckCircle2,
} from 'lucide-react';

export type AdminTab = 'overview' | 'projects' | 'add' | 'categories' | 'settings';

export type TourPlacement = 'bottom' | 'top' | 'left' | 'right';

export interface TourStep {
  id: number;
  title: string;
  categoryLabel: string;
  targetId: string;
  requiredTab: AdminTab;
  requiredDisplayType?: 'sequence' | 'single';
  preferredPlacement: TourPlacement;
  description: string;
  tip: string;
}

export const TOUR_STEPS: TourStep[] = [
  {
    id: 1,
    title: 'Create a New Project',
    categoryLabel: 'Step 1 of 10 • Start Upload',
    targetId: 'tour-new-project-btn',
    requiredTab: 'overview',
    preferredPlacement: 'bottom',
    description:
      'Click "+ New Project" here (or "Add New Project" in the sidebar) whenever you want to add a finished waterproofing, roofing, epoxy, or renovation showcase.',
    tip: 'You can start a project on-site as a draft and finish publishing later.',
  },
  {
    id: 2,
    title: 'Enter Project Heading (Optional)',
    categoryLabel: 'Step 2 of 10 • Project Title',
    targetId: 'tour-title-input',
    requiredTab: 'add',
    preferredPlacement: 'bottom',
    description:
      'Type a descriptive heading that clients will see on the website (e.g., "Manzini Commercial Flat Roof Seal"). Leave it blank to use the selected service category as the title.',
    tip: 'Short location + job-type titles help homeowners immediately recognize your work.',
  },
  {
    id: 3,
    title: 'Select Official Service Category',
    categoryLabel: 'Step 3 of 10 • Category',
    targetId: 'tour-category-select',
    requiredTab: 'add',
    preferredPlacement: 'bottom',
    description:
      'Assign your project to one of Liquid Rubber Tech’s 7 official service categories so visitors can filter your Featured Work accurately.',
    tip: 'Categories automatically sync with the filter tabs on the public Featured Work page.',
  },
  {
    id: 4,
    title: 'Display Format & Cover Image',
    categoryLabel: 'Step 4 of 10 • Layout & Cover',
    targetId: 'tour-display-format',
    requiredTab: 'add',
    requiredDisplayType: 'sequence',
    preferredPlacement: 'bottom',
    description:
      'Choose "Sequence" to highlight Before, During, and After progress, or "Single Image" for one finished shot. The website automatically uses your "After" photo (or "Combined" shot) as the gallery cover card.',
    tip: 'Use Sequence mode whenever possible — transformation proof converts the most inquiries.',
  },
  {
    id: 5,
    title: 'Upload Project Photographs',
    categoryLabel: 'Step 5 of 10 • Photo Upload',
    targetId: 'tour-photo-upload',
    requiredTab: 'add',
    requiredDisplayType: 'sequence',
    preferredPlacement: 'top',
    description:
      'Tap any photo slot below to pick images directly from your phone camera roll or computer. JPG, PNG, and WebP files up to 10 MB per photo are supported.',
    tip: 'You will see instant visual previews and can swap or remove any photo before saving.',
  },
  {
    id: 6,
    title: 'Before, During & After Stages',
    categoryLabel: 'Step 6 of 10 • Work Stages',
    targetId: 'tour-image-stages',
    requiredTab: 'add',
    requiredDisplayType: 'sequence',
    preferredPlacement: 'top',
    description:
      '1. Before (Required): Show the initial problem or surface. 2. During (Optional): Show preparation or coating application. 3. After (Required): Finished result — also becomes the public cover thumbnail.',
    tip: 'Try capturing Before and After photos from a similar angle for maximum impact.',
  },
  {
    id: 7,
    title: 'Save as Private Draft',
    categoryLabel: 'Step 7 of 10 • Draft Storage',
    targetId: 'tour-btn-draft',
    requiredTab: 'add',
    preferredPlacement: 'top',
    description:
      'Not ready for visitors to see this project yet? Click "Save as Draft (Private)" to upload your photos safely to Supabase while keeping the project hidden from the live website.',
    tip: 'Drafts show a yellow "Draft" badge and can be published with one tap later.',
  },
  {
    id: 8,
    title: 'Publish to Live Website',
    categoryLabel: 'Step 8 of 10 • Go Live',
    targetId: 'tour-btn-publish',
    requiredTab: 'add',
    preferredPlacement: 'top',
    description:
      'Ready to showcase your completed work? Click "Publish to Live Gallery" to store the images and immediately display the project on liquidrubbertech.co.za.',
    tip: 'No developer deployment needed — live updates appear right away.',
  },
  {
    id: 9,
    title: 'Manage, Edit & Replace Photos',
    categoryLabel: 'Step 9 of 10 • Full Control',
    targetId: 'tour-projects-management',
    requiredTab: 'projects',
    preferredPlacement: 'bottom',
    description:
      'Search by keyword or filter by category and status (Live vs Draft). On each project card, tap Edit to rename/recategorize, tap any stage thumbnail to replace an image, toggle Live/Draft, or delete.',
    tip: 'Deleting a project permanently removes both its database entry and uploaded stage photos.',
  },
  {
    id: 10,
    title: 'Verify Updates on Featured Work',
    categoryLabel: 'Step 10 of 10 • Public Preview',
    targetId: 'tour-public-gallery-link',
    requiredTab: 'overview',
    preferredPlacement: 'bottom',
    description:
      'Click "Public Gallery" anytime to open the live Featured Work page in a new tab and see your newly published projects alongside the rest of your portfolio.',
    tip: 'Need this guide again later? Tap "Replay Guide" inside Settings & Status anytime.',
  },
];

interface PopoverGeometry {
  top: number;
  left: number;
  width: number;
  maxHeight: number;
  placement: TourPlacement;
  arrowOffset: number; // horizontal or vertical offset inside the card pointing at target center
  showArrow: boolean;
  hasTarget: boolean;
}

interface OnboardingTourProps {
  isTourActive: boolean;
  showWelcomePrompt: boolean;
  stepIndex: number;
  currentTab: AdminTab;
  onStartTour: () => void;
  onSkipOrCloseTour: () => void;
  onCompleteTour: () => void;
  onStepChange: (nextIndex: number) => void;
}

const VIEWPORT_PADDING = 10;
const HEADER_SAFE_TOP = 72;
const GAP_TO_TARGET = 14;

export default function OnboardingTour({
  isTourActive,
  showWelcomePrompt,
  stepIndex,
  currentTab,
  onStartTour,
  onSkipOrCloseTour,
  onCompleteTour,
  onStepChange,
}: OnboardingTourProps) {
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null);
  const [geometry, setGeometry] = useState<PopoverGeometry>({
    top: 88,
    left: 16,
    width: 340,
    maxHeight: 320,
    placement: 'bottom',
    arrowOffset: 160,
    showArrow: false,
    hasTarget: false,
  });

  const popoverRef = useRef<HTMLDivElement | null>(null);
  const lastScrolledStepRef = useRef<number | null>(null);

  const currentStep = TOUR_STEPS[stepIndex] || TOUR_STEPS[0];

  const computeGeometry = useCallback((rect: DOMRect | null) => {
    if (typeof window === 'undefined') return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isNarrow = vw < 640;
    const cardWidth = isNarrow
      ? Math.max(260, vw - VIEWPORT_PADDING * 2)
      : Math.min(360, vw - VIEWPORT_PADDING * 2);

    const maxAllowedHeight = Math.max(
      170,
      Math.min(
        vh - HEADER_SAFE_TOP - VIEWPORT_PADDING,
        Math.floor(vh * (isNarrow ? 0.46 : 0.65))
      )
    );
    const measuredHeight = popoverRef.current?.offsetHeight || 240;
    const cardHeight = Math.min(measuredHeight, maxAllowedHeight);

    if (!rect || rect.width === 0 || rect.height === 0) {
      setGeometry({
        top: Math.max(HEADER_SAFE_TOP, Math.round((vh - cardHeight) / 2)),
        left: Math.round((vw - cardWidth) / 2),
        width: cardWidth,
        maxHeight: maxAllowedHeight,
        placement: 'bottom',
        arrowOffset: Math.round(cardWidth / 2),
        showArrow: false,
        hasTarget: false,
      });
      return;
    }

    const targetCenterX = rect.left + rect.width / 2;
    const targetCenterY = rect.top + rect.height / 2;

    const spaceBelow = vh - VIEWPORT_PADDING - (rect.bottom + GAP_TO_TARGET);
    const spaceAbove = rect.top - GAP_TO_TARGET - HEADER_SAFE_TOP;
    const spaceRight = vw - VIEWPORT_PADDING - (rect.right + GAP_TO_TARGET);
    const spaceLeft = rect.left - GAP_TO_TARGET - VIEWPORT_PADDING;

    const fitsBelow = spaceBelow >= cardHeight;
    const fitsAbove = spaceAbove >= cardHeight;
    const fitsRight = !isNarrow && spaceRight >= cardWidth && vh - HEADER_SAFE_TOP - VIEWPORT_PADDING >= cardHeight;
    const fitsLeft = !isNarrow && spaceLeft >= cardWidth && vh - HEADER_SAFE_TOP - VIEWPORT_PADDING >= cardHeight;

    // Candidate priority depending on screen width and preferred placement
    const orderedCandidates: TourPlacement[] = isNarrow
      ? currentStep.preferredPlacement === 'top'
        ? ['top', 'bottom']
        : ['bottom', 'top']
      : [
          currentStep.preferredPlacement,
          ...(currentStep.preferredPlacement === 'top'
            ? (['bottom', 'right', 'left'] as TourPlacement[])
            : currentStep.preferredPlacement === 'bottom'
              ? (['top', 'right', 'left'] as TourPlacement[])
              : (['bottom', 'top', 'left', 'right'] as TourPlacement[])),
        ];

    let chosenPlacement: TourPlacement | null = null;
    for (const candidate of orderedCandidates) {
      if (candidate === 'bottom' && fitsBelow) { chosenPlacement = 'bottom'; break; }
      if (candidate === 'top' && fitsAbove) { chosenPlacement = 'top'; break; }
      if (candidate === 'right' && fitsRight) { chosenPlacement = 'right'; break; }
      if (candidate === 'left' && fitsLeft) { chosenPlacement = 'left'; break; }
    }

    // Fallback when target is very large (e.g. Upload Grid) or viewport is short (mobile landscape):
    // Place on whichever side has more room and clamp inside safe viewport bounds.
    if (!chosenPlacement) {
      if (!isNarrow && Math.max(spaceRight, spaceLeft) >= cardWidth) {
        chosenPlacement = spaceRight >= spaceLeft ? 'right' : 'left';
      } else {
        chosenPlacement = spaceBelow >= spaceAbove ? 'bottom' : 'top';
      }
    }

    let top = HEADER_SAFE_TOP;
    let left = VIEWPORT_PADDING;
    let arrowOffset = Math.round(cardWidth / 2);
    let showArrow = true;

    const maxTop = Math.max(HEADER_SAFE_TOP, vh - VIEWPORT_PADDING - cardHeight);

    if (chosenPlacement === 'bottom') {
      const idealTop = rect.bottom + GAP_TO_TARGET;
      top = Math.max(HEADER_SAFE_TOP, Math.min(idealTop, maxTop));
      const idealLeft = targetCenterX - cardWidth / 2;
      left = Math.max(VIEWPORT_PADDING, Math.min(idealLeft, vw - VIEWPORT_PADDING - cardWidth));
      arrowOffset = Math.max(24, Math.min(cardWidth - 24, targetCenterX - left));
      if (top < rect.bottom + 2) showArrow = false;
    } else if (chosenPlacement === 'top') {
      const idealTop = rect.top - GAP_TO_TARGET - cardHeight;
      top = Math.max(HEADER_SAFE_TOP, Math.min(idealTop, maxTop));
      const idealLeft = targetCenterX - cardWidth / 2;
      left = Math.max(VIEWPORT_PADDING, Math.min(idealLeft, vw - VIEWPORT_PADDING - cardWidth));
      arrowOffset = Math.max(24, Math.min(cardWidth - 24, targetCenterX - left));
      if (top + cardHeight > rect.top - 2) showArrow = false;
    } else if (chosenPlacement === 'right') {
      left = Math.min(rect.right + GAP_TO_TARGET, vw - VIEWPORT_PADDING - cardWidth);
      const idealTop = targetCenterY - cardHeight / 2;
      top = Math.max(HEADER_SAFE_TOP, Math.min(idealTop, maxTop));
      arrowOffset = Math.max(24, Math.min(cardHeight - 24, targetCenterY - top));
      if (left < rect.right + 2) showArrow = false;
    } else {
      left = Math.max(VIEWPORT_PADDING, rect.left - GAP_TO_TARGET - cardWidth);
      const idealTop = targetCenterY - cardHeight / 2;
      top = Math.max(HEADER_SAFE_TOP, Math.min(idealTop, maxTop));
      arrowOffset = Math.max(24, Math.min(cardHeight - 24, targetCenterY - top));
      if (left + cardWidth > rect.left - 2) showArrow = false;
    }

    setGeometry({
      top: Math.round(top),
      left: Math.round(left),
      width: Math.round(cardWidth),
      maxHeight: Math.round(maxAllowedHeight),
      placement: chosenPlacement,
      arrowOffset: Math.round(arrowOffset),
      showArrow,
      hasTarget: true,
    });
  }, [currentStep.preferredPlacement]);

  // Measure target rect, auto-scroll target into comfortable view on step change, and track scroll/resize
  useEffect(() => {
    if (!isTourActive) {
      lastScrolledStepRef.current = null;
      setTargetRect(null);
      return;
    }

    let rafId = 0;
    let settleTimer: ReturnType<typeof setTimeout> | null = null;
    let postScrollTimer: ReturnType<typeof setTimeout> | null = null;
    let resizeObs: ResizeObserver | null = null;
    let cancelled = false;

    const measure = () => {
      if (cancelled) return;
      const el = document.getElementById(currentStep.targetId);
      if (el) {
        const rect = el.getBoundingClientRect();
        setTargetRect(rect);
        computeGeometry(rect);
      } else {
        setTargetRect(null);
        computeGeometry(null);
      }
    };

    const scheduleMeasure = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measure);
    };

    // Wait briefly for tab/display_type transition if element mounts async
    let retryCount = 0;
    const waitAndSettle = () => {
      if (cancelled) return;
      const el = document.getElementById(currentStep.targetId);
      if (!el && retryCount < 6) {
        retryCount += 1;
        settleTimer = setTimeout(waitAndSettle, 50);
        return;
      }

      if (el && lastScrolledStepRef.current !== stepIndex) {
        lastScrolledStepRef.current = stepIndex;
        const isInStickyHeader = Boolean(el.closest('header'));
        if (!isInStickyHeader) {
          const rect = el.getBoundingClientRect();
          const isCompletelyVisible =
            rect.top >= HEADER_SAFE_TOP + 12 &&
            rect.bottom <= window.innerHeight - 12 &&
            rect.left >= 0 &&
            rect.right <= window.innerWidth;

          if (!isCompletelyVisible) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
          }
        }
      }
      measure();

      postScrollTimer = setTimeout(measure, 340);
    };

    settleTimer = setTimeout(waitAndSettle, 80);

    window.addEventListener('resize', scheduleMeasure, { passive: true });
    window.addEventListener('scroll', scheduleMeasure, true);

    if (typeof ResizeObserver !== 'undefined' && popoverRef.current) {
      resizeObs = new ResizeObserver(scheduleMeasure);
      resizeObs.observe(popoverRef.current);
    }

    return () => {
      cancelled = true;
      if (settleTimer) clearTimeout(settleTimer);
      if (postScrollTimer) clearTimeout(postScrollTimer);
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', scheduleMeasure);
      window.removeEventListener('scroll', scheduleMeasure, true);
      if (resizeObs) resizeObs.disconnect();
    };
  }, [isTourActive, stepIndex, currentTab, currentStep.targetId, computeGeometry]);

  // Keyboard shortcuts while tour is active (ignoring arrow keys while editing inputs)
  useEffect(() => {
    if (!isTourActive) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditingField =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        Boolean(target?.isContentEditable);

      if (e.key === 'Escape') {
        onSkipOrCloseTour();
      } else if (!isEditingField && e.key === 'ArrowRight') {
        if (stepIndex < TOUR_STEPS.length - 1) {
          onStepChange(stepIndex + 1);
        } else {
          onCompleteTour();
        }
      } else if (!isEditingField && e.key === 'ArrowLeft') {
        if (stepIndex > 0) {
          onStepChange(stepIndex - 1);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isTourActive, stepIndex, onStepChange, onCompleteTour, onSkipOrCloseTour]);

  const isLastStep = stepIndex === TOUR_STEPS.length - 1;

  return (
    <>
      {/* ==============================================================
          NON-BLOCKING CONTEXTUAL ONBOARDING COACHMARK
          ============================================================== */}
      {isTourActive && (
        <div
          className="fixed inset-0 z-50 pointer-events-none"
          role="dialog"
          aria-modal="false"
          aria-label={`Dashboard tutorial step ${stepIndex + 1} of ${TOUR_STEPS.length}: ${currentStep.title}`}
        >
          {/* Crisp Non-Blocking Highlight Frame around Target Element */}
          {targetRect && targetRect.width > 0 && targetRect.height > 0 && (
            <div
              className="fixed pointer-events-none rounded-xl border-2 border-brand-green transition-all duration-200 ease-out"
              style={{
                top: Math.max(4, targetRect.top - 5),
                left: Math.max(4, targetRect.left - 5),
                width: Math.min(window.innerWidth - 8, targetRect.width + 10),
                height: Math.min(window.innerHeight - 8, targetRect.height + 10),
                boxShadow:
                  '0 0 0 4px rgba(57, 255, 20, 0.16), 0 0 26px rgba(57, 255, 20, 0.38)',
              }}
            >
              {/* Step Number Callout Tag on Highlight Box */}
              <span className="absolute -top-3 -left-1 sm:-left-2 px-2 py-0.5 rounded-full bg-brand-green text-black font-mono font-bold text-[10px] shadow-md">
                {stepIndex + 1}/{TOUR_STEPS.length}
              </span>
            </div>
          )}

          {/* Compact Contextual Note Card Positioned Adjacent to Target */}
          <div
            ref={popoverRef}
            className="fixed pointer-events-auto transition-all duration-200 ease-out flex flex-col"
            style={{
              top: `${geometry.top}px`,
              left: `${geometry.left}px`,
              width: `${geometry.width}px`,
              maxHeight: `${geometry.maxHeight}px`,
            }}
          >
            {/* Directional Arrow Caret Pointing Toward Highlighted UI Control */}
            {geometry.hasTarget && geometry.showArrow && geometry.placement === 'bottom' && (
              <div
                className="w-3 h-3 bg-[#121613] border-l-2 border-t-2 border-brand-green/70 rotate-45 absolute -top-1.5 z-10 pointer-events-none"
                style={{ left: `${geometry.arrowOffset - 6}px` }}
              />
            )}
            {geometry.hasTarget && geometry.showArrow && geometry.placement === 'top' && (
              <div
                className="w-3 h-3 bg-[#121613] border-r-2 border-b-2 border-brand-green/70 rotate-45 absolute -bottom-1.5 z-10 pointer-events-none"
                style={{ left: `${geometry.arrowOffset - 6}px` }}
              />
            )}
            {geometry.hasTarget && geometry.showArrow && geometry.placement === 'right' && (
              <div
                className="w-3 h-3 bg-[#121613] border-l-2 border-b-2 border-brand-green/70 rotate-45 absolute -left-1.5 z-10 pointer-events-none"
                style={{ top: `${geometry.arrowOffset - 6}px` }}
              />
            )}
            {geometry.hasTarget && geometry.showArrow && geometry.placement === 'left' && (
              <div
                className="w-3 h-3 bg-[#121613] border-r-2 border-t-2 border-brand-green/70 rotate-45 absolute -right-1.5 z-10 pointer-events-none"
                style={{ top: `${geometry.arrowOffset - 6}px` }}
              />
            )}

            {/* Instructional Card Surface */}
            <div className="rounded-2xl bg-[#121613]/95 backdrop-blur-xl border-2 border-brand-green/65 shadow-[0_14px_45px_rgba(0,0,0,0.85),0_0_24px_rgba(57,255,20,0.18)] p-4 sm:p-5 overflow-y-auto space-y-3">
              {/* Header Row */}
              <div className="flex items-start justify-between gap-2.5">
                <div className="flex items-start gap-2.5 min-w-0">
                  <span className="w-7 h-7 rounded-lg bg-brand-green/20 border border-brand-green/40 text-brand-green font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {stepIndex + 1}
                  </span>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-brand-green block">
                      {currentStep.categoryLabel}
                    </span>
                    <h3 className="font-display font-bold text-white text-sm leading-snug">
                      {currentStep.title}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onSkipOrCloseTour}
                  aria-label="Close dashboard tutorial"
                  title="Close tutorial"
                  className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors shrink-0 -mr-1 -mt-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* 10-Step Interactive Progress Dots */}
              <div className="grid grid-cols-10 gap-1">
                {TOUR_STEPS.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onStepChange(idx)}
                    title={`Jump to Step ${idx + 1}: ${s.title}`}
                    aria-label={`Jump to Step ${idx + 1}: ${s.title}`}
                    className={`h-1.5 rounded-full transition-all duration-200 ${
                      idx === stepIndex
                        ? 'bg-brand-green shadow-sm shadow-brand-green'
                        : idx < stepIndex
                          ? 'bg-brand-green/55 hover:bg-brand-green/80'
                          : 'bg-white/15 hover:bg-white/30'
                    }`}
                  />
                ))}
              </div>

              {/* Practical Guidance */}
              <p className="text-xs text-gray-200 leading-relaxed">
                {currentStep.description}
              </p>

              {/* Quick Pro Tip */}
              <div className="p-2.5 rounded-xl bg-black/45 border border-white/10 text-[11px] text-gray-300 flex items-start gap-2">
                <Lightbulb className="w-3.5 h-3.5 text-brand-blue shrink-0 mt-0.5" />
                <span className="leading-snug">{currentStep.tip}</span>
              </div>

              {/* Controls Footer */}
              <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={onSkipOrCloseTour}
                  className="text-[11px] text-gray-400 hover:text-white font-semibold py-1.5 px-1 transition-colors"
                >
                  Skip
                </button>

                <div className="flex items-center gap-1.5 sm:gap-2">
                  {stepIndex > 0 && (
                    <button
                      type="button"
                      onClick={() => onStepChange(stepIndex - 1)}
                      className="inline-flex items-center gap-1 px-3 py-2 min-h-[36px] rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-colors"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span>Back</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      if (isLastStep) {
                        onCompleteTour();
                      } else {
                        onStepChange(stepIndex + 1);
                      }
                    }}
                    className="inline-flex items-center gap-1 px-3.5 py-2 min-h-[36px] rounded-xl bg-brand-green text-black font-bold text-xs hover:bg-brand-blue transition-colors shadow-md shadow-brand-green/20"
                  >
                    <span>{isLastStep ? 'Done' : 'Next'}</span>
                    {isLastStep ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==============================================================
          NON-BLOCKING FIRST-TIME WELCOME CARD
          ============================================================== */}
      {showWelcomePrompt && !isTourActive && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-sm z-40 pointer-events-auto">
          <div className="p-4 sm:p-5 rounded-2xl bg-[#121613]/95 backdrop-blur-xl border border-brand-green/50 shadow-[0_12px_40px_rgba(0,0,0,0.8)] space-y-3.5">
            <div className="flex items-start justify-between gap-2.5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-brand-green/15 text-brand-green border border-brand-green/35 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-green block">
                    Interactive Guide • 10 Steps
                  </span>
                  <h3 className="font-display font-bold text-white text-sm leading-tight">
                    New to the Gallery Portal?
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={onSkipOrCloseTour}
                aria-label="Dismiss tutorial prompt"
                className="p-1.5 text-gray-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-gray-300 leading-relaxed">
              Take a quick walkthrough with live pointers showing how to upload Before/During/After photos, save private drafts, and publish straight to Featured Work.
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onStartTour}
                className="flex-1 py-2.5 px-3 rounded-xl bg-brand-green text-black font-bold text-xs hover:bg-brand-blue transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-brand-green/20"
              >
                <PlayCircle className="w-4 h-4" />
                <span>Start Guide</span>
              </button>
              <button
                type="button"
                onClick={onSkipOrCloseTour}
                className="py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 font-bold text-xs border border-white/10 transition-colors"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
