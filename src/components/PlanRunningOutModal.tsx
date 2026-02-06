"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";

export type PlanRunningOutModalProps = {
  open: boolean;
  onClose: () => void;
  goItHref: string;
  showMask?: boolean;
  title?: string;
  description?: string;
  hintText?: string;
  email?: string;
  imageSrc?: string;
  imageAlt?: string;
  image?: React.ReactNode;
  goItText?: string;
  copyText?: string;
  copiedText?: string;
  closeAriaLabel?: string;
  showClose?: boolean;
  showCopy?: boolean;
  onCopy?: () => void;
  onGoIt?: () => void;
  className?: string;
  maskClassName?: string;
  cardClassName?: string;
};

const DEFAULT_TITLE = "Oops, your plan is running out...";
const DEFAULT_DESCRIPTION = "Your leftover minutes are shorter than this meeting";
const DEFAULT_HINT_TEXT = "Wait for the monthly refresh, or email us for more:";
const DEFAULT_EMAIL = "hello@sales-savvy.ai";
const DEFAULT_GO_IT_TEXT = "Got it!";
const DEFAULT_COPY_TEXT = "Copy";
const DEFAULT_COPIED_TEXT = "Copied";
const DEFAULT_CLOSE_ARIA_LABEL = "Close";

export default function PlanRunningOutModal({
  open,
  onClose,
  goItHref,
  showMask = true,
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  hintText = DEFAULT_HINT_TEXT,
  email = DEFAULT_EMAIL,
  imageSrc,
  imageAlt = "Plan running out",
  image,
  goItText = DEFAULT_GO_IT_TEXT,
  copyText = DEFAULT_COPY_TEXT,
  copiedText = DEFAULT_COPIED_TEXT,
  closeAriaLabel = DEFAULT_CLOSE_ARIA_LABEL,
  showClose = true,
  showCopy = true,
  onCopy,
  onGoIt,
  className = "",
  maskClassName = "",
  cardClassName = "",
}: PlanRunningOutModalProps) {
  const [copied, setCopied] = useState(false);

  const effectiveImage = useMemo(() => {
    if (image) {
      return image;
    }
    if (!imageSrc) {
      return null;
    }
    return (
      <img
        src={imageSrc}
        alt={imageAlt}
        className="mx-auto h-40 w-40 object-contain"
      />
    );
  }, [image, imageAlt, imageSrc]);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  if (!open) {
    return null;
  }

  const handleCopy = async () => {
    if (!email) {
      return;
    }
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = email;
        textarea.setAttribute("readonly", "true");
        textarea.style.position = "absolute";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      onCopy?.();
    } catch {
      setCopied(false);
    }
  };

  const handleGoIt = () => {
    onGoIt?.();
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center px-4 ${
        showMask ? "bg-black/40" : ""
      } ${maskClassName}`}
    >
      <div
        role="dialog"
        aria-modal="true"
        className={`relative w-full max-w-[760px] rounded-2xl bg-white px-8 pb-10 pt-8 shadow-xl ${cardClassName} ${className}`}
      >
        {showClose ? (
          <button
            type="button"
            aria-label={closeAriaLabel}
            onClick={onClose}
            className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-100"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M6 6l12 12M18 6l-12 12" />
            </svg>
          </button>
        ) : null}

        {effectiveImage ? <div className="mb-6">{effectiveImage}</div> : null}

        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900">{title}</h2>
          {description ? (
            <p className="mt-3 text-sm text-gray-500">{description}</p>
          ) : null}
          {hintText ? (
            <p className="mt-4 text-sm text-gray-500">{hintText}</p>
          ) : null}
        </div>

        {(email || showCopy) && (
          <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
            {email ? (
              <span className="text-sm font-medium text-gray-900">{email}</span>
            ) : null}
            {showCopy && email ? (
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-3 py-1 text-xs font-medium text-gray-600 transition hover:bg-gray-50"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M8 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z" />
                  <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2" />
                </svg>
                {copied ? copiedText : copyText}
              </button>
            ) : null}
          </div>
        )}

        <div className="mt-8">
          <Link
            href={goItHref}
            onClick={handleGoIt}
            className="inline-flex w-full items-center justify-center rounded-lg bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            {goItText}
          </Link>
        </div>
      </div>
    </div>
  );
}
