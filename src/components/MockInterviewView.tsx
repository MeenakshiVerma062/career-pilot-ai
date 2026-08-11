import React, { useState } from 'react';
import { StudentProfile, MockInterviewSession, InterviewQuestion } from '../types';
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  PhoneOff,
  Sparkles,
  Maximize2,
  Volume2,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  RefreshCw,
  Zap,
  Activity,
  Bot,
  User as UserIcon
} from 'lucide-react';

interface MockInterviewViewProps {
  profile: StudentProfile;
}

export const MockInterviewView: React.FC<MockInterviewViewProps> = ({ profile }) => {
  const [isMicActive, setIsMicActive] = useState(true);
  const [isVideoActive, setIsVideoActive] = useState(false);
  const [userAnswer, setUserAnswer] = useState(
    'In my last role at TechCorp, we noticed our main dashboard re-rendered heavily during real-time data pushes. I benchmarked with Chrome Profiler, identified unmemoized context providers, applied React.memo, and split state stores using Zustand. Page load time dropped by 38%.'
  );

  const [loading, setLoading] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState<InterviewQuestion>({
    id: 'q-1',
    questionNumber: 1,
    category: 'Technical',
    questionText:
      'Could you describe a time when you had to optimize a complex React frontend or system? What was your approach and the specific outcome?',
    userAnswer:
      'In my last role at TechCorp, we noticed our main dashboard re-rendered heavily during real-time data pushes. I benchmarked with Chrome Profiler, identified unmemoized context providers, applied React.memo, and split state stores using Zustand. Page load time dropped by 38%.',
    aiEvaluation: {
      score: 95,
      feedback:
        'Outstanding technical structure! Using Chrome Profiler metrics and splitting Zustand stores directly solved the bottleneck with crisp 38% quantification.',
      keyMistakes: ['Could briefly mention how Web Vitals (LCP/INP) were affected.'],
      suggestedAnswer:
        'In my internship at TechCorp, I addressed excessive re-renders during high-frequency WebSocket streams. I used React DevTools Profiler to locate broad context re-renders, migrated state to Zustand with granular selectors, and memoized heavy components. This reduced frame drops by 60% and improved LCP by 38%.'
    }
  });

  const [questionsHistory, setQuestionsHistory] = useState<InterviewQuestion[]>([currentQuestion]);

  const handleEvaluateAndNext = async () => {
    if (!userAnswer.trim()) return;
    setLoading(true);

    try {
      const res = await fetch('/api/ai/mock-interview/answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetRole: profile.preferredRole,
          question: currentQuestion.questionText,
          userAnswer
        })
      });

      const data = await res.json();
      if (data.evaluation) {
        const evalData = data.evaluation;

        // Update current question with evaluation
        const updatedCurrent: InterviewQuestion = {
          ...currentQuestion,
          userAnswer,
          aiEvaluation: {
            score: evalData.score,
            feedback: evalData.feedback,
            keyMistakes: evalData.keyMistakes,
            suggestedAnswer: evalData.suggestedAnswer
          }
        };

        // Create next question
        const nextQ: InterviewQuestion = {
          id: `q-${questionsHistory.length + 1}`,
          questionNumber: questionsHistory.length + 1,
          category: questionsHistory.length % 2 === 0 ? 'Project' : 'HR',
          questionText: evalData.nextQuestion
        };

        setQuestionsHistory([...questionsHistory.slice(0, -1), updatedCurrent, nextQ]);
        setCurrentQuestion(nextQ);
        setUserAnswer('');
      }
    } catch (err) {
      console.error('Interview eval error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-fade-in pb-12">
      {/* Top Header */}
      <div className="flex justify-between items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#44e2cd]/10 border border-[#44e2cd]/20 text-[#44e2cd] text-xs font-mono mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Real-time Speech Interviewer</span>
          </div>
          <h2 className="text-2xl font-bold text-[#e0e3e5]">AI Mock Technical Interview Session</h2>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#44e2cd] animate-ping"></span>
          <span className="text-xs font-mono text-[#44e2cd]">Live Session</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: AI Interviewer Video Avatar Stage */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-[#1d2022] rounded-2xl border border-[#45464d]/30 p-6 flex flex-col items-center justify-between text-center relative overflow-hidden h-[380px] shadow-2xl">
            {/* Stage header info */}
            <div className="w-full flex justify-between items-center z-10">
              <span className="bg-[#101415] border border-[#45464d]/40 text-[#44e2cd] text-[10px] font-mono px-3 py-1 rounded-full flex items-center gap-1.5">
                <Activity className="w-3 h-3 text-[#44e2cd] animate-pulse" /> Listening...
              </span>
              <Maximize2 className="w-4 h-4 text-[#909097] cursor-pointer hover:text-white" />
            </div>

            {/* AI Avatar Orb Animation */}
            <div className="relative z-10 my-auto">
              <div className="w-36 h-36 rounded-full bg-gradient-to-tr from-[#44e2cd] via-[#9162fc] to-[#d0bcff] p-1 shadow-[0_0_40px_rgba(68,226,205,0.4)] animate-pulse">
                <div className="w-full h-full bg-[#101415] rounded-full flex items-center justify-center relative overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400"
                    alt="Alexia AI Interviewer"
                    className="w-full h-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101415] via-transparent to-transparent"></div>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mt-4">Alexia</h3>
              <p className="text-xs font-mono text-[#44e2cd]">Senior Engineering Manager AI</p>
            </div>

            {/* Audio Waveform visualization */}
            <div className="w-full flex items-center justify-center gap-1.5 z-10">
              {[40, 75, 30, 90, 60, 100, 45, 80, 50].map((height, i) => (
                <div
                  key={i}
                  className="w-1 bg-[#44e2cd] rounded-full transition-all duration-300 animate-pulse"
                  style={{ height: `${isMicActive ? height / 3 : 4}px` }}
                ></div>
              ))}
            </div>
          </div>

          {/* Call Controls Bar */}
          <div className="bg-[#1d2022] rounded-2xl border border-[#45464d]/30 p-4 flex justify-around items-center">
            <button
              onClick={() => setIsMicActive(!isMicActive)}
              className={`p-3 rounded-full transition-all ${
                isMicActive ? 'bg-[#323537] text-white hover:bg-[#45464d]' : 'bg-[#93000a] text-white'
              }`}
            >
              {isMicActive ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setIsVideoActive(!isVideoActive)}
              className={`p-3 rounded-full transition-all ${
                isVideoActive ? 'bg-[#323537] text-white' : 'bg-[#323537] text-[#909097]'
              }`}
            >
              {isVideoActive ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
            </button>

            <button
              onClick={() => alert('Interview Session Ended')}
              className="bg-[#ffb4ab]/20 text-[#ffb4ab] border border-[#ffb4ab]/30 px-6 py-2.5 rounded-full font-bold text-xs flex items-center gap-2 hover:bg-[#ffb4ab]/30 transition-all"
            >
              <PhoneOff className="w-4 h-4" />
              <span>End</span>
            </button>
          </div>

          {/* Real-time speech analysis meters */}
          <div className="bg-[#1d2022] rounded-2xl border border-[#45464d]/30 p-5 space-y-3">
            <h4 className="text-xs font-mono text-[#909097] uppercase">Real-time Speech Analysis</h4>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#c6c6cd]">Confidence Score</span>
                <span className="font-mono text-[#44e2cd]">High (92%)</span>
              </div>
              <div className="w-full h-1.5 bg-[#323537] rounded-full overflow-hidden">
                <div className="h-full bg-[#44e2cd] rounded-full w-[92%]"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#c6c6cd]">Pacing (WPM)</span>
                <span className="font-mono text-[#d0bcff]">Optimal (135 WPM)</span>
              </div>
              <div className="w-full h-1.5 bg-[#323537] rounded-full overflow-hidden">
                <div className="h-full bg-[#d0bcff] rounded-full w-[75%]"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Live Transcript & AI Question / Answer Input */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-[#1d2022] rounded-2xl border border-[#45464d]/30 p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-[#45464d]/20 pb-3">
              <h3 className="text-base font-semibold text-white flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-[#44e2cd]" />
                <span>Live Question #{currentQuestion.questionNumber}</span>
              </h3>
              <span className="bg-[#d0bcff]/10 text-[#d0bcff] border border-[#d0bcff]/20 px-2.5 py-0.5 rounded text-[11px] font-mono">
                {currentQuestion.category}
              </span>
            </div>

            {/* Question Text */}
            <div className="bg-[#101415] p-4 rounded-xl border border-[#45464d]/30 flex items-start gap-3">
              <Bot className="w-5 h-5 text-[#44e2cd] shrink-0 mt-0.5" />
              <p className="text-sm text-white font-medium leading-relaxed">{currentQuestion.questionText}</p>
            </div>

            {/* Answer Textarea */}
            <div>
              <label className="block text-xs font-mono text-[#909097] mb-1">Your Response (Speak or Type)</label>
              <textarea
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                rows={5}
                className="w-full bg-[#101415] border border-[#45464d]/40 rounded-xl p-3 text-xs text-white focus:border-[#44e2cd] outline-none leading-relaxed"
                placeholder="Type or speak your structured answer using the STAR method..."
              />
            </div>

            <button
              onClick={handleEvaluateAndNext}
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#44e2cd] to-[#03c6b2] text-[#003731] font-bold text-xs hover:shadow-[0_0_20px_rgba(68,226,205,0.4)] transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <span>Evaluating Answer with Gemini AI...</span>
              ) : (
                <>
                  <Zap className="w-4 h-4" />
                  <span>Evaluate Response & Get Next Question</span>
                </>
              )}
            </button>
          </div>

          {/* Display Evaluation if available on current question */}
          {currentQuestion.aiEvaluation && (
            <div className="bg-[#1d2022] rounded-2xl border border-[#44e2cd]/30 p-6 space-y-3">
              <div className="flex justify-between items-center border-b border-[#45464d]/20 pb-3">
                <span className="text-xs font-mono text-[#44e2cd] uppercase">Gemini AI Answer Feedback</span>
                <span className="text-lg font-bold text-[#44e2cd] font-mono">
                  {currentQuestion.aiEvaluation.score} / 100
                </span>
              </div>

              <p className="text-xs text-[#c6c6cd] leading-relaxed">{currentQuestion.aiEvaluation.feedback}</p>

              <div>
                <span className="text-[11px] font-mono text-[#d0bcff] block mb-1">Suggested Model Response:</span>
                <p className="text-xs text-[#e0e3e5] bg-[#101415] p-3 rounded-xl border border-[#45464d]/30 leading-relaxed font-mono">
                  {currentQuestion.aiEvaluation.suggestedAnswer}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
