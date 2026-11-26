import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Github,
  OctagonX,
  RotateCcw,
  ShieldCheck,
  Terminal,
  X,
} from 'lucide-react';
import type { SiteContent } from '../types/content';

interface HeroSectionProps {
  content: SiteContent;
}

type ApprovalState = 'pending' | 'approved' | 'denied' | 'stopped';

const NATIVE_RUNTIMES = [
  { name: 'Antigravity', icon: './icons/antigravity-color.svg' },
  { name: 'OpenAI Codex', icon: './icons/codex-color.svg' },
  { name: 'Claude Code', icon: './icons/claudecode-color.svg' },
  { name: 'Claude Desktop', icon: './icons/claude-color.svg' },
  { name: 'DeepSeek', icon: './icons/deepseek-color.svg' },
];

export function HeroSection({ content }: HeroSectionProps) {
  const [approvalState, setApprovalState] = useState<ApprovalState>('pending');
  const { hero } = content;
  const { stage } = hero;

  const statusText =
    approvalState === 'pending'
      ? stage.statusLive
      : approvalState === 'approved'
        ? stage.statusApproved
        : approvalState === 'denied'
          ? stage.statusDenied
          : stage.statusStopped;

  return (
    <section id="top" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-eyebrow">
              <span className="hero-dot" aria-hidden="true" />
              <span>{hero.eyebrow}</span>
            </div>

            <h1 className="hero-title">
              {hero.headlinePrefix}
              <em>{hero.headlineAccent}</em>
              {hero.headlineSuffix}
            </h1>

            <p className="hero-lead">{hero.lead}</p>

            <p className="hero-prereq">
              {hero.prereqPrefix}
              <a
                href="https://github.com/xiaoran7/agenthub/blob/main/docs/ARCHITECTURE.md"
                target="_blank"
                rel="noopener noreferrer"
              >
                {hero.prereqLink}
              </a>
              {hero.prereqSuffix}
            </p>

            <div className="hero-cta-row">
              <a href="#install" className="btn btn-primary">
                <span>{hero.primaryCta}</span>
                <ArrowRight size={17} strokeWidth={2.1} />
              </a>
              <a
                href="https://github.com/xiaoran7/agenthub"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <Github size={17} strokeWidth={2} />
                <span>{hero.secondaryCta}</span>
              </a>
            </div>

            <div className="runtime-strip">
              <div className="runtime-strip-label">{hero.supportedLabel}</div>
              <div className="runtime-chips">
                {NATIVE_RUNTIMES.map((rt) => (
                  <span key={rt.name} className="runtime-chip">
                    <img src={rt.icon} alt="" width={17} height={17} aria-hidden="true" />
                    <span>{rt.name}</span>
                  </span>
                ))}
                <span className="runtime-chip runtime-chip-acp">{hero.acpNote}</span>
              </div>
            </div>
          </div>

          <div className="hero-stage-wrap">
            <div className="hero-stage-card" aria-label="Interactive AgentHub remote session preview">
              <div className="stage-topbar">
                <div className="stage-host">
                  <Terminal size={15} strokeWidth={2.1} />
                  <span>{stage.hostLabel}</span>
                </div>
                <span className="stage-status" data-state={approvalState}>
                  <span className="stage-status-dot" aria-hidden="true" />
                  <span>{statusText}</span>
                </span>
              </div>

              <div className="stage-body">
                <div className="stage-user-msg">{stage.userPrompt}</div>

                <div className="stage-thinking">
                  <ChevronRight size={14} />
                  <span>{stage.thinkingSummary}</span>
                </div>

                <p className="stage-reply">{stage.assistantReply}</p>

                <div className="stage-diff">
                  <div className="stage-diff-head">
                    <span>
                      {stage.workspaceBadge}/{stage.diffFile}
                      <span className="diff-counts">
                        <span className="diff-add-badge">+4</span>
                        <span className="diff-del-badge">-1</span>
                      </span>
                    </span>
                    <span>
                      {approvalState === 'approved' ? stage.diffStatusDone : stage.diffStatusPending}
                    </span>
                  </div>
                  <pre className="stage-diff-lines">
                    <code>
                      <span className="diff-line-del">{'-   self.outbox.push_unchecked(frame)?;'}</span>
                      <span className="diff-line-add">{'+   if frame.client_seq <= self.ack_watermark {'}</span>
                      <span className="diff-line-add">{'+     return Ok(AckStatus::Skipped);'}</span>
                      <span className="diff-line-add">{'+   }'}</span>
                      <span className="diff-line-add">{'+   self.outbox.commit_idempotent(frame)?;'}</span>
                    </code>
                  </pre>
                </div>
              </div>

              <div className="approval-dock" role="region" aria-live="polite" aria-label={stage.approvalApp}>
                <div className="approval-head">
                  <span className="approval-app">
                    <ShieldCheck size={15} strokeWidth={2.2} />
                    <span>{stage.approvalApp}</span>
                  </span>
                  {approvalState !== 'pending' ? (
                    <button
                      type="button"
                      className="approval-reset-btn"
                      onClick={() => setApprovalState('pending')}
                    >
                      <RotateCcw size={13} />
                      <span>{stage.btnReset}</span>
                    </button>
                  ) : (
                    <span className="approval-meta-inline">{stage.approvalMeta}</span>
                  )}
                </div>

                <p className="approval-title">{stage.approvalTitle}</p>
                <code className="approval-cmd">$ {stage.approvalCommand}</code>

                {approvalState === 'pending' ? (
                  <div className="approval-actions">
                    <button
                      type="button"
                      className="approval-btn approval-btn-approve"
                      onClick={() => setApprovalState('approved')}
                    >
                      <Check size={15} strokeWidth={2.4} />
                      <span>{stage.btnApprove}</span>
                    </button>
                    <button
                      type="button"
                      className="approval-btn"
                      onClick={() => setApprovalState('denied')}
                    >
                      <X size={15} strokeWidth={2.2} />
                      <span>{stage.btnDeny}</span>
                    </button>
                    <button
                      type="button"
                      className="approval-btn approval-btn-danger"
                      onClick={() => setApprovalState('stopped')}
                    >
                      <OctagonX size={15} strokeWidth={2.1} />
                      <span>{stage.btnStop}</span>
                    </button>
                  </div>
                ) : (
                  <div className="approval-receipt" data-state={approvalState}>
                    {approvalState === 'approved'
                      ? stage.approvedReceipt
                      : approvalState === 'denied'
                        ? stage.deniedReceipt
                        : stage.stoppedReceipt}
                  </div>
                )}
              </div>
            </div>

            <div className="stage-hint">{stage.tryHint}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
