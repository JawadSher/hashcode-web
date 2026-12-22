export function WorkflowGraph() {
  return (
    <figure className="workflow-graph mt-10 overflow-hidden rounded-2xl border border-border-subtle bg-panel">
      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle px-4 py-3 sm:px-5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">Execution map</p>
          <p className="mt-1 text-sm font-medium text-ink">One request. A controlled path to a verified result.</p>
        </div>
        <span className="inline-flex items-center gap-2 font-mono text-[10px] text-ink-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
          LangGraph orchestration
        </span>
      </figcaption>

      <div className="workflow-graph-canvas px-3 py-4 sm:px-5 sm:py-6">
        <svg
          className="workflow-graph-desktop hidden w-full sm:block"
          viewBox="0 0 1000 270"
          role="img"
          aria-labelledby="workflow-graph-title workflow-graph-description"
        >
          <title id="workflow-graph-title">HashCode request routing and project workflow</title>
          <desc id="workflow-graph-description">
            The local intent router sends conversations directly to a response. Project requests move through inspection, the agent tool loop, permission approval, and validation.
          </desc>
          <defs>
            <pattern id="workflow-dots-desktop" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="#777782" fillOpacity="0.16" />
            </pattern>
            <marker id="workflow-arrow-desktop" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0 0 8 4 0 8Z" fill="#83838c" />
            </marker>
          </defs>
          <rect width="1000" height="270" fill="url(#workflow-dots-desktop)" />
          <path className="workflow-graph-path" d="M178 98H215" markerEnd="url(#workflow-arrow-desktop)" />
          <path className="workflow-graph-path" d="M373 98H410" markerEnd="url(#workflow-arrow-desktop)" />
          <path className="workflow-graph-path" d="M568 98H605" markerEnd="url(#workflow-arrow-desktop)" />
          <path className="workflow-graph-path" d="M763 98H800" markerEnd="url(#workflow-arrow-desktop)" />
          <path className="workflow-graph-branch" d="M99 135V204H215" markerEnd="url(#workflow-arrow-desktop)" />
          <text x="151" y="190" className="workflow-graph-label">conversation</text>
          <text x="433" y="69" className="workflow-graph-label">project request</text>

          <g className="workflow-graph-node">
            <rect x="20" y="62" width="158" height="72" rx="12" />
            <text x="36" y="87" className="workflow-graph-index">01 / ROUTER</text>
            <text x="36" y="111" className="workflow-graph-title">Local intent</text>
          </g>
          <g className="workflow-graph-node">
            <rect x="215" y="62" width="158" height="72" rx="12" />
            <text x="231" y="87" className="workflow-graph-index">02 / CONTEXT</text>
            <text x="231" y="111" className="workflow-graph-title">Inspect project</text>
          </g>
          <g className="workflow-graph-node workflow-graph-node-active">
            <rect x="410" y="62" width="158" height="72" rx="12" />
            <text x="426" y="87" className="workflow-graph-index">03 / RUNTIME</text>
            <text x="426" y="111" className="workflow-graph-title">Agent tool loop</text>
          </g>
          <g className="workflow-graph-node">
            <rect x="605" y="62" width="158" height="72" rx="12" />
            <text x="621" y="87" className="workflow-graph-index">04 / PERMISSIONS</text>
            <text x="621" y="111" className="workflow-graph-title">Review changes</text>
          </g>
          <g className="workflow-graph-node">
            <rect x="800" y="62" width="178" height="72" rx="12" />
            <text x="816" y="87" className="workflow-graph-index">05 / VALIDATION</text>
            <text x="816" y="111" className="workflow-graph-title">Apply &amp; verify</text>
          </g>
          <g className="workflow-graph-node workflow-graph-node-branch">
            <rect x="215" y="178" width="190" height="54" rx="10" />
            <text x="231" y="201" className="workflow-graph-index">DIRECT RESPONSE</text>
            <text x="231" y="219" className="workflow-graph-branch-title">No project scan</text>
          </g>
          <circle className="workflow-graph-pulse" r="4">
            <animateMotion dur="4.8s" repeatCount="indefinite" path="M178 98H215H373H410H568H605H763H800" />
          </circle>
        </svg>

        <svg
          className="workflow-graph-mobile mx-auto block w-full sm:hidden"
          viewBox="0 0 360 590"
          role="img"
          aria-labelledby="workflow-graph-mobile-title workflow-graph-mobile-description"
        >
          <title id="workflow-graph-mobile-title">HashCode request routing and project workflow</title>
          <desc id="workflow-graph-mobile-description">
            Conversations receive a direct response. Project requests continue through inspection, the agent tool loop, permission approval, and validation.
          </desc>
          <defs>
            <pattern id="workflow-dots-mobile" width="18" height="18" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="#777782" fillOpacity="0.16" />
            </pattern>
            <marker id="workflow-arrow-mobile" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0 0 8 4 0 8Z" fill="#83838c" />
            </marker>
          </defs>
          <rect width="360" height="590" fill="url(#workflow-dots-mobile)" />
          <path className="workflow-graph-path" d="M110 88V202H180V220" markerEnd="url(#workflow-arrow-mobile)" />
          <path className="workflow-graph-path" d="M180 284V318" markerEnd="url(#workflow-arrow-mobile)" />
          <path className="workflow-graph-path" d="M180 382V416" markerEnd="url(#workflow-arrow-mobile)" />
          <path className="workflow-graph-path" d="M180 480V514" markerEnd="url(#workflow-arrow-mobile)" />
          <path className="workflow-graph-branch" d="M200 56H284V142H220" markerEnd="url(#workflow-arrow-mobile)" />
          <text x="228" y="99" className="workflow-graph-label">conversation</text>

          <g className="workflow-graph-node">
            <rect x="20" y="24" width="180" height="64" rx="12" />
            <text x="38" y="49" className="workflow-graph-index">01 / ROUTER</text>
            <text x="38" y="72" className="workflow-graph-title">Local intent</text>
          </g>
          <g className="workflow-graph-node workflow-graph-node-branch">
            <rect x="220" y="110" width="128" height="64" rx="12" />
            <text x="232" y="135" className="workflow-graph-index">DIRECT</text>
            <text x="232" y="158" className="workflow-graph-branch-title">Reply</text>
          </g>
          <g className="workflow-graph-node">
            <rect x="65" y="220" width="230" height="64" rx="12" />
            <text x="83" y="245" className="workflow-graph-index">02 / CONTEXT</text>
            <text x="83" y="268" className="workflow-graph-title">Inspect project</text>
          </g>
          <g className="workflow-graph-node workflow-graph-node-active">
            <rect x="65" y="318" width="230" height="64" rx="12" />
            <text x="83" y="343" className="workflow-graph-index">03 / RUNTIME</text>
            <text x="83" y="366" className="workflow-graph-title">Agent tool loop</text>
          </g>
          <g className="workflow-graph-node">
            <rect x="65" y="416" width="230" height="64" rx="12" />
            <text x="83" y="441" className="workflow-graph-index">04 / PERMISSIONS</text>
            <text x="83" y="464" className="workflow-graph-title">Review changes</text>
          </g>
          <g className="workflow-graph-node">
            <rect x="65" y="514" width="230" height="64" rx="12" />
            <text x="83" y="539" className="workflow-graph-index">05 / VALIDATION</text>
            <text x="83" y="562" className="workflow-graph-title">Apply &amp; verify</text>
          </g>
          <circle className="workflow-graph-pulse" r="4">
            <animateMotion dur="4.8s" repeatCount="indefinite" path="M110 88V202H180V220V284V318V382V416V480V514" />
          </circle>
        </svg>
      </div>
      <p className="border-t border-border-subtle px-4 py-2.5 font-mono text-[10px] text-ink-muted sm:px-5">
        Conversations route locally; project work follows the permission and validation path.
      </p>
    </figure>
  );
}
