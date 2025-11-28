import React from 'react';
import ReactMarkdown from 'react-markdown';

interface MarkdownRendererProps {
  content: string;
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  return (
    <div className="prose prose-invert prose-sm max-w-none 
      prose-headings:font-semibold prose-headings:text-slate-100 prose-headings:tracking-tight
      prose-h1:text-2xl prose-h1:border-b prose-h1:border-slate-800 prose-h1:pb-2 prose-h1:mb-4
      prose-h2:text-xl prose-h2:text-blue-100 prose-h2:mt-8
      prose-h3:text-lg prose-h3:text-blue-200/90
      prose-p:text-slate-300 prose-p:leading-7
      prose-strong:text-white prose-strong:font-semibold
      prose-ul:my-4 prose-li:text-slate-300
      prose-pre:bg-slate-950 prose-pre:border prose-pre:border-slate-800 prose-pre:rounded-xl prose-pre:shadow-sm
      prose-code:text-blue-200 prose-code:bg-slate-800/50 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:font-mono prose-code:text-[0.9em]
      ">
      <ReactMarkdown
        components={{
          code({ className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || '');
            const isInline = !match;
            return isInline ? (
              <code className="bg-slate-800/80 border border-slate-700/50 px-1.5 py-0.5 rounded text-blue-200 font-mono text-[0.85em]" {...props}>
                {children}
              </code>
            ) : (
              <div className="relative group">
                <div className="absolute top-0 right-0 px-2 py-1 text-[10px] text-slate-500 font-mono uppercase tracking-wider bg-slate-900/50 rounded-bl-lg border-b border-l border-slate-800">
                  {match?.[1] || 'code'}
                </div>
                <code className={`${className} block overflow-x-auto`} {...props}>
                  {children}
                </code>
              </div>
            );
          }
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};