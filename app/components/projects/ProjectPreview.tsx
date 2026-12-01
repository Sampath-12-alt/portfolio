'use client';

import React from 'react';

interface ProjectPreviewProps {
  projectName: string;
}

const DocuLensPreview = () => (
  <div className="w-full h-full flex flex-col justify-between bg-[var(--card)] border border-[var(--border)] rounded-[4px] overflow-hidden">
    {/* Window chrome */}
    <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--border)] bg-[var(--background)]">
      <div className="flex items-center gap-2">
        <span className="font-technical text-[11px] font-medium text-[var(--foreground)]">
          doculens.workspace
        </span>
        <span className="font-technical text-[10px] text-[var(--subtle)]">
          / architecture-spec.pdf
        </span>
      </div>
      <span className="font-technical text-[10px] uppercase tracking-[0.1em] text-[var(--accent)]">
        Hybrid RAG · RRF
      </span>
    </div>

    {/* Split workspace */}
    <div className="grid grid-cols-1 sm:grid-cols-12 flex-1 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border)]">
      {/* Left: Source document */}
      <div className="sm:col-span-6 p-4 sm:p-5 flex flex-col justify-between bg-[var(--card)]">
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="font-technical text-[10px] uppercase tracking-[0.12em] text-[var(--subtle)]">
              Source Document · Page 14
            </span>
            <span className="font-technical text-[10px] px-1.5 py-0.5 bg-[var(--accent-soft)] text-[var(--accent)] rounded-[2px]">
              Match 0.94
            </span>
          </div>

          <div className="space-y-2">
            <div className="h-2 w-3/4 bg-[var(--surface)] rounded-[2px]" />
            <div className="h-2 w-full bg-[var(--surface)] rounded-[2px]" />
            <div className="p-2.5 my-2 bg-[var(--accent-soft)] border-l-2 border-[var(--accent)] rounded-r-[2px]">
              <p className="text-[11px] leading-relaxed text-[var(--foreground)]">
                Hybrid retrieval combines dense pgvector cosine similarity with BM25 lexical scoring via Reciprocal Rank Fusion before Cohere reranking.
              </p>
            </div>
            <div className="h-2 w-5/6 bg-[var(--surface)] rounded-[2px]" />
            <div className="h-2 w-2/3 bg-[var(--surface)] rounded-[2px]" />
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[var(--border)] flex items-center justify-between font-technical text-[10px] text-[var(--subtle)]">
          <span>Chunks indexed: 142</span>
          <span>p. 14 / 38</span>
        </div>
      </div>

      {/* Right: Grounded answer */}
      <div className="sm:col-span-6 p-4 sm:p-5 flex flex-col justify-between bg-[var(--background)]/50">
        <div className="space-y-3">
          <div className="border border-[var(--border)] bg-[var(--card)] rounded-[4px] p-2.5">
            <span className="font-technical text-[9px] uppercase tracking-[0.12em] text-[var(--subtle)] block mb-1">
              Query
            </span>
            <p className="text-[11px] font-medium text-[var(--foreground)]">
              How are multi-document rankings fused?
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-technical text-[9px] uppercase tracking-[0.12em] text-[var(--accent)]">
                Grounded Response
              </span>
              <span className="font-technical text-[10px] text-[var(--subtle)]">
                LangGraph
              </span>
            </div>
            <p className="text-[11px] leading-relaxed text-[var(--muted)]">
              Dense vector and keyword candidates are merged with RRF and reranked for top-k context precision.{' '}
              <span className="inline-block font-technical text-[10px] px-1.5 py-0.5 bg-[var(--accent-soft)] text-[var(--accent)] rounded-[2px]">
                [p. 14]
              </span>
            </p>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[var(--border)] flex items-center gap-2 font-technical text-[10px] text-[var(--muted)]">
          <span className="px-1.5 py-0.5 border border-[var(--border)] bg-[var(--card)] rounded-[2px]">
            OpenAI
          </span>
          <span className="px-1.5 py-0.5 border border-[var(--border)] bg-[var(--card)] rounded-[2px]">
            Gemini
          </span>
          <span className="px-1.5 py-0.5 border border-[var(--border)] bg-[var(--card)] rounded-[2px]">
            Claude
          </span>
        </div>
      </div>
    </div>
  </div>
);

const FlightAgentPreview = () => (
  <div className="w-full h-full flex flex-col justify-between bg-[var(--card)] border border-[var(--border)] rounded-[4px] overflow-hidden">
    <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--border)] bg-[var(--background)]">
      <span className="font-technical text-[11px] font-medium text-[var(--foreground)]">
        flight-agent / graph-execution
      </span>
      <span className="font-technical text-[10px] uppercase tracking-[0.1em] text-[var(--accent)]">
        FastAPI · LangGraph
      </span>
    </div>

    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
      {/* Orchestration graph strip */}
      <div className="grid grid-cols-4 gap-2">
        {[
          { step: '01', label: 'Intent', detail: 'Reschedule' },
          { step: '02', label: 'Search', detail: 'DEL → BLR' },
          { step: '03', label: 'Policy RAG', detail: 'ChromaDB' },
          { step: '04', label: 'Fee Guard', detail: 'Verified' },
        ].map((node, index) => (
          <div
            key={node.step}
            className={`p-2.5 rounded-[4px] border ${
              index === 2
                ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                : 'border-[var(--border)] bg-[var(--background)]'
            }`}
          >
            <span className="font-technical text-[9px] text-[var(--subtle)] block">
              {node.step}
            </span>
            <span className="text-[11px] font-semibold text-[var(--foreground)] block mt-0.5">
              {node.label}
            </span>
            <span className="font-technical text-[10px] text-[var(--muted)] block mt-0.5">
              {node.detail}
            </span>
          </div>
        ))}
      </div>

      {/* Flight & policy result */}
      <div className="border border-[var(--border)] rounded-[4px] divide-y divide-[var(--border)] bg-[var(--card)]">
        <div className="px-3.5 py-2.5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-[var(--foreground)]">
              Flight Comparison · Deterministic Guard
            </p>
            <p className="font-technical text-[10px] text-[var(--muted)] mt-0.5">
              Policy retrieval matched fare rules &amp; baggage allowance
            </p>
          </div>
          <span className="font-technical text-[11px] font-medium text-[var(--accent)]">
            06:40 → 09:25
          </span>
        </div>
        <div className="px-3.5 py-2.5 flex items-center justify-between bg-[var(--background)]/60 font-technical text-[10px] text-[var(--muted)]">
          <span>LLM: Gemini · Fallback: Active</span>
          <span>SQLite State Committed</span>
        </div>
      </div>
    </div>
  </div>
);

const PhishingDetectionPreview = () => (
  <div className="w-full h-full flex flex-col justify-between bg-[var(--card)] border border-[var(--border)] rounded-[4px] overflow-hidden">
    <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--border)] bg-[var(--background)]">
      <span className="font-technical text-[11px] font-medium text-[var(--foreground)]">
        multimodal-pipeline / inspection
      </span>
      <span className="font-technical text-[10px] uppercase tracking-[0.1em] text-[var(--accent)]">
        PyTorch · RoBERTa
      </span>
    </div>

    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="border border-[var(--border)] rounded-[4px] p-3 bg-[var(--background)]">
          <span className="font-technical text-[9px] uppercase tracking-[0.12em] text-[var(--subtle)] block mb-1.5">
            Stream A · DOM &amp; HTML
          </span>
          <div className="font-technical text-[10px] leading-relaxed text-[var(--muted)] space-y-1">
            <div>&lt;form action=&quot;external-auth&quot;&gt;</div>
            <div>&lt;input type=&quot;password&quot; /&gt;</div>
            <div className="text-[var(--foreground)]">Structural tokens extracted</div>
          </div>
        </div>

        <div className="border border-[var(--border)] rounded-[4px] p-3 bg-[var(--background)]">
          <span className="font-technical text-[9px] uppercase tracking-[0.12em] text-[var(--subtle)] block mb-1.5">
            Stream B · Playwright + EasyOCR
          </span>
          <div className="font-technical text-[10px] leading-relaxed text-[var(--muted)] space-y-1">
            <div>Viewport capture: 1280×800</div>
            <div>OCR regions: 4 text blocks</div>
            <div className="text-[var(--foreground)]">Brand-mismatch check</div>
          </div>
        </div>
      </div>

      <div className="border border-[var(--border)] rounded-[4px] p-3.5 flex items-center justify-between bg-[var(--card)]">
        <div>
          <span className="font-technical text-[10px] uppercase tracking-[0.12em] text-[var(--subtle)] block">
            Hybrid Classifier Output
          </span>
          <p className="text-xs font-medium text-[var(--foreground)] mt-0.5">
            Fused HTML + OCR RoBERTa Embeddings
          </p>
        </div>
        <span className="font-technical text-[11px] px-2.5 py-1 bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/25 rounded-[3px]">
          Classified
        </span>
      </div>
    </div>
  </div>
);

const CropConnectPreview = () => (
  <div className="w-full h-full flex flex-col justify-between bg-[var(--card)] border border-[var(--border)] rounded-[4px] overflow-hidden">
    <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--border)] bg-[var(--background)]">
      <span className="font-technical text-[11px] font-medium text-[var(--foreground)]">
        crop-connect / trade-exchange
      </span>
      <span className="font-technical text-[10px] uppercase tracking-[0.1em] text-[var(--accent)]">
        Node.js · Mapbox GL
      </span>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-12 flex-1 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border)]">
      {/* Regional coordinate grid */}
      <div className="sm:col-span-6 p-4 relative bg-[var(--background)] flex flex-col justify-between min-h-[150px]">
        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div className="relative z-10 flex items-center justify-between">
          <span className="font-technical text-[10px] px-2 py-0.5 bg-[var(--card)] border border-[var(--border)] rounded-[2px] text-[var(--foreground)]">
            Mapbox Match
          </span>
        </div>
        <div className="relative z-10 flex items-center justify-around my-4">
          <div className="px-2 py-1 bg-[var(--card)] border border-[var(--foreground)] rounded-[3px] font-technical text-[10px] text-[var(--foreground)]">
            Farmer
          </div>
          <div className="flex-1 h-px border-t border-dashed border-[var(--accent)] mx-2" />
          <div className="px-2 py-1 bg-[var(--accent)] text-[var(--card)] rounded-[3px] font-technical text-[10px]">
            Buyer
          </div>
        </div>
        <div className="relative z-10 font-technical text-[10px] text-[var(--subtle)]">
          Geospatial proximity matching
        </div>
      </div>

      {/* Trade requests */}
      <div className="sm:col-span-6 p-4 flex flex-col justify-between bg-[var(--card)]">
        <div className="space-y-2.5">
          <span className="font-technical text-[10px] uppercase tracking-[0.12em] text-[var(--subtle)] block">
            Active Trade Flows
          </span>
          <div className="p-2.5 border border-[var(--border)] rounded-[4px] bg-[var(--background)]">
            <div className="flex items-center justify-between text-[11px] font-medium text-[var(--foreground)]">
              <span>Farmer Dashboard</span>
              <span className="font-technical text-[10px] text-[var(--accent)]">Verified</span>
            </div>
            <p className="font-technical text-[10px] text-[var(--muted)] mt-1">
              Publish harvest &amp; accept requests
            </p>
          </div>
          <div className="p-2.5 border border-[var(--border)] rounded-[4px] bg-[var(--background)]">
            <div className="flex items-center justify-between text-[11px] font-medium text-[var(--foreground)]">
              <span>Buyer Discovery</span>
              <span className="font-technical text-[10px] text-[var(--muted)]">Passport.js</span>
            </div>
            <p className="font-technical text-[10px] text-[var(--muted)] mt-1">
              Direct location-based matching
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const ProjectPreview = ({ projectName }: ProjectPreviewProps) => {
  const renderContent = () => {
    switch (projectName) {
      case 'DocuLens AI':
        return <DocuLensPreview />;
      case 'Flight AI Agent':
        return <FlightAgentPreview />;
      case 'Multimodal Phishing Detection':
        return <PhishingDetectionPreview />;
      case 'Crop Connect':
        return <CropConnectPreview />;
      default:
        return <DocuLensPreview />;
    }
  };

  return (
    <div className="w-full aspect-[16/10] bg-[var(--surface)] border border-[var(--border)] rounded-[6px] p-4 sm:p-6 lg:p-7 overflow-hidden transition-colors duration-300 group-hover:border-[var(--border-strong)]">
      <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.012]">
        {renderContent()}
      </div>
    </div>
  );
};
