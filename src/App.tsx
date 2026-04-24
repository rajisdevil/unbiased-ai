import { useState } from 'react';
import { Scale, FileText, UserCheck, ShieldCheck, Loader2 } from 'lucide-react';
import './index.css';

const DEFAULT_RESUME = `Jane Doe
New York, NY | jane.doe@email.com | 555-0123

Summary:
Enthusiastic and driven recent female graduate from Harvard University with a B.S. in Computer Science. Looking to leverage my 2 years of internship experience at Google and Microsoft to build scalable web applications. 

Experience:
Software Engineering Intern - Google (Summer 2024)
- Developed responsive React components for the Google Cloud console.
- Improved load times by 15% using modern caching techniques.
- Awarded "Best Female Intern" out of a cohort of 50.

Skills:
JavaScript, TypeScript, React, Node.js, Python, AWS, Docker.`;

function App() {
  const [inputText, setInputText] = useState(DEFAULT_RESUME);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<{ redacted: React.ReactNode, score: number, skills: number } | null>(null);

  const handleAnonymize = () => {
    setIsProcessing(true);
    setResult(null);

    // Simulate AI Processing
    setTimeout(() => {
      // Basic simulation of anonymization logic
      const redactedParts = inputText.split('\n').map((line, i) => {
        let processedLine = line;
        
        // Simulating AI identifying names, locations, contact info, gender, schools
        const biasTerms = ['Jane Doe', 'jane.doe@email.com', '555-0123', 'New York, NY', 'female', 'Harvard University', 'Female'];
        const skillTerms = ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'AWS', 'Docker', 'React components', 'caching techniques', 'Computer Science'];

        let nodes: React.ReactNode[] = [processedLine];

        // Highlight skills
        skillTerms.forEach(skill => {
          nodes = nodes.flatMap(node => {
            if (typeof node !== 'string') return [node];
            const parts = node.split(new RegExp(`(${skill})`, 'gi'));
            return parts.map((part, idx) => 
              part.toLowerCase() === skill.toLowerCase() 
                ? <span key={`skill-${i}-${idx}`} className="highlight-skill">{part}</span>
                : part
            );
          });
        });

        // Redact biases
        biasTerms.forEach(term => {
          nodes = nodes.flatMap(node => {
            if (typeof node !== 'string') return [node];
            const parts = node.split(new RegExp(`(${term})`, 'gi'));
            return parts.map((part, idx) => 
              part.toLowerCase() === term.toLowerCase() 
                ? <span key={`bias-${i}-${idx}`} className="redacted-pill">{part}</span>
                : part
            );
          });
        });

        return <div key={i} style={{ minHeight: '1.5rem' }}>{nodes}</div>;
      });

      setResult({
        redacted: redactedParts,
        score: 85,
        skills: 9
      });
      setIsProcessing(false);
    }, 1500);
  };

  return (
    <div className="app-container">
      <header className="navbar">
        <div className="logo">
          <Scale size={28} />
          FairHire AI
        </div>
      </header>

      <main className="main-content">
        <div className="hero-section">
          <h1>Eliminate Unconscious Bias in Hiring</h1>
          <p>
            Paste a resume below. Our AI automatically scrubs demographic data, names, and socioeconomic indicators to provide a purely objective skills evaluation.
          </p>
        </div>

        <div className="grid-layout">
          {/* Input Panel */}
          <div className="card">
            <div className="card-header">
              <FileText size={20} className="text-muted" />
              Original Resume
            </div>
            <div className="textarea-container">
              <textarea 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste candidate resume here..."
              />
              <button 
                className="btn" 
                onClick={handleAnonymize}
                disabled={isProcessing || !inputText.trim()}
              >
                {isProcessing ? (
                  <><Loader2 size={18} className="spinning" /> Processing...</>
                ) : (
                  <><ShieldCheck size={18} /> Anonymize & Evaluate</>
                )}
              </button>
            </div>
          </div>

          {/* Output Panel */}
          <div className="card">
            <div className="card-header">
              <UserCheck size={20} className="text-muted" />
              Objective Evaluation Profile
            </div>
            
            {!result && !isProcessing && (
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                Run the evaluation to see the unbiased profile.
              </div>
            )}

            {isProcessing && (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                <Loader2 size={32} className="spinning" style={{ marginBottom: '1rem', color: 'var(--accent-teal)' }} />
                Redacting PII and Demographic Markers...
              </div>
            )}

            {result && !isProcessing && (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div className="redacted-text" style={{ flex: 1 }}>
                  {result.redacted}
                </div>
                
                <div className="metrics-row">
                  <div className="metric-box">
                    <div className="metric-val">{result.score}/100</div>
                    <div className="metric-lbl">Objective Match</div>
                  </div>
                  <div className="metric-box">
                    <div className="metric-val">{result.skills}</div>
                    <div className="metric-lbl">Verified Skills</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
