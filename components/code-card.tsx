"use client";

import { motion, useReducedMotion } from "motion/react";

const codeLines = [
  <><span className="code-keyword">const</span> <span className="code-variable">kairo</span> <span className="code-operator">=</span> {"{"}</>,
  <>&nbsp;&nbsp;<span className="code-property">studies</span>: <span className="code-string">&quot;Computer Science&quot;</span>,</>,
  <>&nbsp;&nbsp;<span className="code-property">year</span>: <span className="code-number">3</span>,</>,
  <>&nbsp;&nbsp;<span className="code-property">interests</span>: [</>,
  <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-string">&quot;software&quot;</span>,</>,
  <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-string">&quot;systems&quot;</span>,</>,
  <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-string">&quot;stories&quot;</span>,</>,
  <>&nbsp;&nbsp;],</>,
  <>&nbsp;&nbsp;<span className="code-property">approach</span>: <span className="code-string">&quot;stay curious&quot;</span>,</>,
  <>{"};"}</>,
];

export default function CodeCard() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      className="code-card"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18, rotate: 1 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.7, delay: 0.12 }}
    >
      <div className="code-card-header">
        <div className="window-controls" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="code-filename">about-me.php</span>
        <span className="code-language">PHP</span>
      </div>
      <div aria-label="A PHP-inspired code illustration" className="code-editor">
        <div className="code-gutter" aria-hidden="true">
          {codeLines.map((_, index) => (
            <span key={index}>{String(index + 1).padStart(2, "0")}</span>
          ))}
        </div>
        <pre className="code-content">
          <code>
            <span className="code-line">
              <span className="code-tag">&lt;?php</span>
            </span>
            {codeLines.map((line, index) => (
              <span className="code-line" key={index}>
                {line}
              </span>
            ))}
          </code>
        </pre>
      </div>
      <div className="code-card-footer">
        <span>
          <span className="code-footer-dot" />
          learning by building
        </span>
        <span>UTF-8</span>
      </div>
    </motion.div>
  );
}
