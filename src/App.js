import { useState } from 'react';
import './App.css';

function App() {
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const questions = [
    {
      id: 1,
      question: "Who are the primary users of this solution?",
      optionA: "Copilot Studio – Internal employees",
      optionB: "Hybrid – Internal users with limited external access",
      optionC: "Azure AI Foundry – External customers or partners"
    },
    {
      id: 2,
      question: "Where will users primarily interact with the solution?",
      optionA: "Copilot Studio – Microsoft Teams / Microsoft 365",
      optionB: "Hybrid – M365 plus a custom web or app interface",
      optionC: "Azure AI Foundry – Web, mobile apps, or APIs"
    },
    {
      id: 3,
      question: "How much UI customization is required?",
      optionA: "Copilot Studio – Standard conversational UI is sufficient",
      optionB: "Hybrid – Moderate UI customization required",
      optionC: "Azure AI Foundry – Fully custom user experience required"
    },
    {
      id: 4,
      question: "Who will build and own the solution?",
      optionA: "Copilot Studio – Business or Power Platform teams",
      optionB: "Hybrid – Fusion teams (Business + IT)",
      optionC: "Azure AI Foundry – AI engineering or platform teams"
    },
    {
      id: 5,
      question: "How quickly does this need to go to production?",
      optionA: "Copilot Studio – Weeks",
      optionB: "Hybrid – 1 to 2 months",
      optionC: "Azure AI Foundry – Strategic timeline, quality over speed"
    },
    {
      id: 6,
      question: "What is the expected lifespan of this solution?",
      optionA: "Copilot Studio – Tactical or departmental",
      optionB: "Hybrid – Long‑lived but evolving",
      optionC: "Azure AI Foundry – Strategic, multi‑year product or platform"
    },
    {
      id: 7,
      question: "How complex is the AI reasoning required?",
      optionA: "Copilot Studio – Basic Q&A or guided conversations",
      optionB: "Hybrid – Moderate reasoning with tools",
      optionC: "Azure AI Foundry – Agentic reasoning, planning, or memory"
    },
    {
      id: 8,
      question: "How advanced are the RAG (Retrieval Augmented Generation) needs?",
      optionA: "Copilot Studio – Simple grounding on SharePoint or Dataverse",
      optionB: "Hybrid – Partial customization of retrieval logic",
      optionC: "Azure AI Foundry – Custom embeddings, ranking, re‑ranking"
    },
    {
      id: 9,
      question: "How much control is required over AI models?",
      optionA: "Copilot Studio – Platform‑managed models are sufficient",
      optionB: "Hybrid – Limited model control for specific use cases",
      optionC: "Azure AI Foundry – Full model selection and lifecycle control"
    },
    {
      id: 10,
      question: "Will the solution need tool or agent orchestration?",
      optionA: "Copilot Studio – Simple predefined actions",
      optionB: "Hybrid – A small number of coordinated tools",
      optionC: "Azure AI Foundry – Multi‑agent systems and workflows"
    },
    {
      id: 11,
      question: "Which governance model must it align with?",
      optionA: "Copilot Studio – Power Platform DLP and environments",
      optionB: "Hybrid – Power Platform and Azure governance together",
      optionC: "Azure AI Foundry – Azure RBAC, VNets, and MLOps"
    },
    {
      id: 12,
      question: "What level of compliance and auditability is required?",
      optionA: "Copilot Studio – Standard Microsoft 365 compliance",
      optionB: "Hybrid – Enhanced audit and traceability",
      optionC: "Azure AI Foundry – Full regulatory-grade compliance"
    },
    {
      id: 13,
      question: "What authentication model is required?",
      optionA: "Copilot Studio – User-based Entra ID authentication",
      optionB: "Hybrid – User and app-based authentication",
      optionC: "Azure AI Foundry – App‑to‑app or system authentication"
    },
    {
      id: 14,
      question: "What scale is expected for this solution?",
      optionA: "Copilot Studio – Department or internal enterprise use",
      optionB: "Hybrid – Enterprise‑wide internal usage",
      optionC: "Azure AI Foundry – High‑scale, external, customer‑facing"
    },
    {
      id: 15,
      question: "How should costs be managed?",
      optionA: "Copilot Studio – Simple, user‑based pricing",
      optionB: "Hybrid – Mixed cost models",
      optionC: "Azure AI Foundry – Fine‑grained cost and token optimization"
    }
  ];

  const handleOptionChange = (questionId, option) => {
    setAnswers({
      ...answers,
      [questionId]: option
    });
  };

  const handleSubmit = () => {
    // Check if all questions are answered
    if (Object.keys(answers).length !== questions.length) {
      alert('Please answer all questions before submitting.');
      return;
    }

    // Count selections for each option
    const counts = { A: 0, B: 0, C: 0 };
    Object.values(answers).forEach(option => {
      counts[option]++;
    });

    // Calculate percentages
    const total = questions.length;
    const percentages = {
      A: ((counts.A / total) * 100).toFixed(1),
      B: ((counts.B / total) * 100).toFixed(1),
      C: ((counts.C / total) * 100).toFixed(1)
    };

    // Determine the recommendation
    let recommendation = '';
    let recommendationLabel = '';
    const maxPercentage = Math.max(percentages.A, percentages.B, percentages.C);

    if (parseFloat(percentages.A) === parseFloat(maxPercentage)) {
      recommendation = 'Copilot Studio is recommended for your requirement';
      recommendationLabel = 'Copilot Studio';
    } else if (parseFloat(percentages.B) === parseFloat(maxPercentage)) {
      recommendation = 'Hybrid (Copilot Studio and Azure AI Foundry) is recommended for your requirement';
      recommendationLabel = 'Hybrid';
    } else {
      recommendation = 'Azure AI Foundry is recommended for your requirement';
      recommendationLabel = 'Azure AI Foundry';
    }

    setResult({
      recommendation,
      recommendationLabel,
      percentages,
      counts
    });
  };

  const handleReset = () => {
    setAnswers({});
    setResult(null);
  };

  const handleDownloadPDF = async () => {
    if (!result) return;

    try {
      const { jsPDF } = await import('jspdf');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const margin = 10;
      let y = 15;
      const lineHeight = 8;

      pdf.setFontSize(16);
      pdf.text('AI Platform Recommendation Report', margin, y);
      y += lineHeight * 1.5;

      pdf.setFontSize(12);
      pdf.text('Questionnaire results:', margin, y);
      y += lineHeight;

      questions.forEach((q) => {
        if (y > 280) {
          pdf.addPage();
          y = 15;
        }

        const selectedKey = answers[q.id];
        const selectedText = selectedKey === 'A' ? q.optionA.split(' – ')[1] : selectedKey === 'B' ? q.optionB.split(' – ')[1] : q.optionC.split(' – ')[1];

        pdf.setFont(undefined, 'bold');
        pdf.text(`${q.id}. ${q.question}`, margin, y);
        y += lineHeight;

        pdf.setFont(undefined, 'normal');
        const wrapped = pdf.splitTextToSize(`Selected: ${selectedText}`, pageWidth - margin * 2);
        pdf.text(wrapped, margin, y);
        y += lineHeight * wrapped.length;

        y += lineHeight * 0.5;
      });

      if (y > 260) {
        pdf.addPage();
        y = 15;
      }

      pdf.setFontSize(14);
      pdf.setFont(undefined, 'bold');
      pdf.text('Recommendation:', margin, y); y += lineHeight;
      pdf.setFontSize(12);
      pdf.setFont(undefined, 'normal');
      const recWrapped = pdf.splitTextToSize(result.recommendation, pageWidth - margin * 2);
      pdf.text(recWrapped, margin, y);

      pdf.save('recommendation-report.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF with jsPDF. Please ensure jsPDF is installed and try again.');
    }
  };

  return (
    <div className="App">
      <div className="container">
        <h1>AI Platform Decision Assistant</h1>
        <p className="subtitle">Answer the following questions to find the best approach for your solution</p>

        <form className="questionnaire">
          {questions.map((q) => (
            <div key={q.id} className="question-block">
              <h3>{q.id}. {q.question} <span className="required">*</span></h3>
              <div className="options">
                <label className="option">
                  <input
                    type="radio"
                    name={`question-${q.id}`}
                    value="A"
                    checked={answers[q.id] === 'A'}
                    onChange={() => handleOptionChange(q.id, 'A')}
                  />
                  <span className="option-text">{q.optionA.split(' – ')[1]}</span>
                </label>
                <label className="option">
                  <input
                    type="radio"
                    name={`question-${q.id}`}
                    value="B"
                    checked={answers[q.id] === 'B'}
                    onChange={() => handleOptionChange(q.id, 'B')}
                  />
                  <span className="option-text">{q.optionB.split(' – ')[1]}</span>
                </label>
                <label className="option">
                  <input
                    type="radio"
                    name={`question-${q.id}`}
                    value="C"
                    checked={answers[q.id] === 'C'}
                    onChange={() => handleOptionChange(q.id, 'C')}
                  />
                  <span className="option-text">{q.optionC.split(' – ')[1]}</span>
                </label>
              </div>
            </div>
          ))}
        </form>

        <div className="button-group">
          <button onClick={handleSubmit} className="btn btn-submit">
            Submit
          </button>
          <button onClick={handleReset} className="btn btn-reset">
            Reset
          </button>
        </div>

        {result && (
          <div className="result" id="recommendation-content">
            <div className="result-box">
              <h2>Recommendation Result</h2>
              <div className="recommendation-message">
                <p className={`recommendation-text ${result.recommendationLabel.toLowerCase().replace(/\s+/g, '-')}`}>
                  ✓ {result.recommendation}
                </p>
              </div>
              <div className="button-group">
                <button onClick={handleDownloadPDF} className="btn btn-submit">
                  Download as PDF
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
