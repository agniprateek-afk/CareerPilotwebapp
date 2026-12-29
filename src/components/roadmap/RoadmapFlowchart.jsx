import { useState } from 'react';
import { ArrowDown, Check, Sparkles } from 'lucide-react';
import { Card } from '../ui/Card';
import Badge from '../ui/Badge';

const RoadmapFlowchart = ({
  nodes = [],
  phaseStatusById = {},
  onSelectPhase,
}) => {
  const [hoveredNodeId, setHoveredNodeId] = useState(null);

  if (!nodes || nodes.length === 0) return null;

  return (
    <Card variant="elevated" className="p-6 sm:p-7 bg-dark-900 border border-dark-700">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
        <div>
          <h2 className="text-base font-display font-semibold text-dark-50 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary-400" aria-hidden="true" />
            Visual Learning Path
          </h2>
          <p className="text-xs text-dark-400 mt-0.5">
            Hover any stage to preview details, or click to open that phase.
          </p>
        </div>
        <Badge variant="outline" size="sm" className="self-start sm:self-auto">
          {nodes.length} Stages
        </Badge>
      </div>

      <div className="flex flex-col items-center py-1">
        {nodes.map((node, index) => {
          const isHovered = hoveredNodeId === node.id;
          const phaseStatus = node.phaseId ? phaseStatusById[node.phaseId] : null;
          const isCompleted = phaseStatus?.completed;
          const isInProgress = phaseStatus?.inProgress;
          const isLast = index === nodes.length - 1;

          return (
            <div
              key={node.id}
              style={{ animationDelay: `${index * 55}ms` }}
              className="flex flex-col items-center w-full max-w-md animate-slide-up"
            >
              <button
                type="button"
                onMouseEnter={() => setHoveredNodeId(node.id)}
                onMouseLeave={() => setHoveredNodeId(null)}
                onFocus={() => setHoveredNodeId(node.id)}
                onBlur={() => setHoveredNodeId(null)}
                onClick={() => node.phaseId && onSelectPhase?.(node.phaseId)}
                className={`
                  cp-flowchart-node group w-full max-w-sm rounded-xl px-5 py-3.5 text-center cursor-pointer border
                  focus:outline-none
                  ${isCompleted
                    ? 'bg-lime-400/10 border-lime-400/45 text-dark-50'
                    : isInProgress
                      ? 'bg-primary-400/12 border-primary-400/45 text-dark-50'
                      : 'bg-dark-800/80 border-dark-700 text-dark-100 hover:bg-dark-800'
                  }
                `}
              >
                <div className="flex items-center justify-center gap-2">
                  {isCompleted && (
                    <span className="inline-flex h-4.5 w-4.5 items-center justify-center rounded-full bg-lime-400 text-[#0B1220] shrink-0">
                      <Check className="w-3 h-3" aria-hidden="true" />
                    </span>
                  )}
                  <span className="text-sm font-semibold tracking-tight leading-snug">
                    {node.title}
                  </span>
                </div>

                <div
                  className={`grid transition-all duration-200 ease-out ${
                    isHovered ? 'grid-rows-[1fr] opacity-100 mt-2' : 'grid-rows-[0fr] opacity-0 mt-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    {node.subtitle && (
                      <p className="text-xs text-dark-300 leading-relaxed">
                        {node.subtitle}
                      </p>
                    )}
                    <div className="mt-1.5 flex items-center justify-center gap-2 text-[11px] font-medium text-primary-400">
                      <span>Step {index + 1} of {nodes.length}</span>
                      {phaseStatus && (
                        <>
                          <span>·</span>
                          <span>{phaseStatus.percent}% complete</span>
                        </>
                      )}
                      {node.phaseId && (
                        <>
                          <span>·</span>
                          <span className="underline underline-offset-2">Open phase</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </button>

              {!isLast && (
                <div
                  className={`my-1.5 flex flex-col items-center transition-colors duration-200 ${
                    isHovered ? 'text-primary-400' : 'text-dark-600'
                  }`}
                  aria-hidden="true"
                >
                  <div className={`w-px h-3.5 transition-colors duration-200 ${isHovered ? 'bg-primary-400' : 'bg-dark-700'}`} />
                  <ArrowDown className="w-3.5 h-3.5 -mt-1" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
};

export default RoadmapFlowchart;
