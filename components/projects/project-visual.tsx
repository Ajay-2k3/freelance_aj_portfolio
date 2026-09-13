import {
  Activity,
  ArrowRight,
  Check,
  Circle,
  LayoutDashboard,
  ListTodo,
  Plus,
  Search,
  Settings2,
  SlidersHorizontal,
} from "lucide-react";
import { ScrollSurface } from "@/components/animation/scroll-surface";
import type { Project } from "@/types/content";

export function ProjectVisual({ kind }: { kind: Project["visual"] }) {
  return (
    <div
      className={`project-visual visual-${kind}`}
      role="img"
      aria-label={
        kind === "clinic"
          ? "Concept interface: clinic enquiry queue and appointment form, with synthetic entries."
          : kind === "operations"
            ? "Concept interface: Thendral maintenance task board, with synthetic work orders."
            : "Concept interface: stock research dashboard with an illustrative chart, not live market data."
      }
    >
      <div className="visual-grid" aria-hidden="true" />
      <ScrollSurface>
        <div className="product-window" aria-hidden="true">
          <div className="window-bar">
            <span className="window-dots">
              <i />
              <i />
              <i />
            </span>
            <span>
              {kind === "clinic"
                ? "clinic / workspace"
                : kind === "operations"
                  ? "thendral / operations"
                  : "intelligence / research"}
            </span>
            <SlidersHorizontal size={12} />
          </div>
          <div className="product-body">
            <aside className="product-sidebar">
              <span className="product-symbol">
                {kind === "clinic" ? (
                  <Plus />
                ) : kind === "operations" ? (
                  <Activity />
                ) : (
                  <Activity />
                )}
              </span>
              <LayoutDashboard size={16} />
              <ListTodo size={16} />
              <Settings2 size={16} />
            </aside>
            <div className="product-content">
              {kind === "clinic" ? (
                <>
                  <div className="product-title">
                    <div>
                      <small>YOUR WORKSPACE</small>
                      <strong>Every enquiry. A next step.</strong>
                    </div>
                    <span className="mini-tag">Clinic console</span>
                  </div>
                  <div className="clinic-flow">
                    <span>
                      <Circle size={12} /> Requested
                    </span>
                    <ArrowRight size={13} />
                    <span>
                      <Circle size={12} /> In review
                    </span>
                    <ArrowRight size={13} />
                    <span>
                      <Check size={12} /> Contacted
                    </span>
                  </div>
                  <div className="mock-table">
                    <div className="mock-table-head">
                      <span>ENQUIRY</span>
                      <span>STATUS</span>
                    </div>
                    {[
                      "Appointment enquiry",
                      "Service enquiry",
                      "Follow-up request",
                    ].map((label, i) => (
                      <div key={label}>
                        <span>
                          <i className="avatar-placeholder">
                            {String.fromCharCode(65 + i)}
                          </i>
                          {label}
                        </span>
                        <span className="mini-tag">
                          {i === 0
                            ? "New"
                            : i === 1
                              ? "In review"
                              : "Contacted"}
                        </span>
                      </div>
                    ))}
                  </div>
                  <span className="preview-note">
                    Synthetic entries · illustrative interface
                  </span>
                </>
              ) : kind === "operations" ? (
                <>
                  <div className="product-title">
                    <div>
                      <small>FIELD OPERATIONS</small>
                      <strong>Clarity from report to resolution.</strong>
                    </div>
                    <Search size={16} />
                  </div>
                  <div className="kanban-preview">
                    {["Reported", "Assigned", "In progress"].map((stage, i) => (
                      <div key={stage}>
                        <span className="kanban-heading">
                          <i />
                          {stage}
                        </span>
                        <div className="task-preview">
                          <small>DEMO WORK ORDER</small>
                          <strong>
                            {
                              [
                                "Lamp inspection",
                                "Circuit check",
                                "Fixture repair",
                              ][i]
                            }
                          </strong>
                          <span className="skeleton-line" />
                          <span className="skeleton-line short" />
                          <div>
                            <span className="mini-tag">
                              Zone {String.fromCharCode(65 + i)}
                            </span>
                            <span className="avatar-placeholder">{i + 1}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <span className="preview-note">
                    Synthetic work orders · illustrative interface
                  </span>
                </>
              ) : (
                <>
                  <div className="product-title">
                    <div>
                      <small>RESEARCH WORKSPACE</small>
                      <strong>Context beyond the chart.</strong>
                    </div>
                    <span className="mini-tag">Demo data</span>
                  </div>
                  <div className="research-toolbar">
                    <span>Overview</span>
                    <span>Observations</span>
                    <span>Analysis</span>
                  </div>
                  <div className="chart-preview">
                    <svg viewBox="0 0 500 150" preserveAspectRatio="none">
                      <path
                        d="M0 30H500 M0 75H500 M0 120H500"
                        className="chart-grid"
                      />
                      <path
                        d="M0 115L25 100L48 108L72 72L96 86L120 65L146 80L170 62L195 87L217 48L239 55L263 35L287 49L310 23L335 38L362 20L386 44L415 27L443 34L470 14L500 25"
                        className="chart-line"
                      />
                    </svg>
                  </div>
                  <div className="research-footer">
                    <span>
                      <i className="status-dot" /> Illustrative series
                    </span>
                    <span>Source freshness →</span>
                  </div>
                  <span className="preview-note">
                    Synthetic chart · no connected market feed
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </ScrollSurface>
      <div className="visual-footer">
        <span>
          {kind === "clinic"
            ? "01 / ENQUIRY → FOLLOW-UP"
            : kind === "operations"
              ? "02 / REPORT → RESOLUTION"
              : "03 / DATA → UNDERSTANDING"}
        </span>
        <span>CONCEPT PREVIEW</span>
      </div>
    </div>
  );
}
