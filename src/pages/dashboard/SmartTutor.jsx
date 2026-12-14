import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  Compass,
  Info,
  Map,
  Send,
  Sparkles,
  User,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getPredefinedCareerById, getStudentSkillsList } from '../../data/careerCatalog';
import { getRoadmapSnapshot } from '../../utils/studentWorkspace';
import Button from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

const SmartTutor = () => {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const prefilledTopic = searchParams.get('topic') || '';

  const career = user?.selectedCareerId
    ? getPredefinedCareerById(user.selectedCareerId)
    : null;
  const snapshot = user?.selectedCareerId
    ? getRoadmapSnapshot(user.selectedCareerId, user.roadmapProgress, user.roadmapTaskTimestamps)
    : null;
  const studentSkills = useMemo(
    () => getStudentSkillsList(user?.onboardingData),
    [user?.onboardingData]
  );

  const [input, setInput] = useState(
    prefilledTopic ? `Explain ${prefilledTopic} and how it fits my roadmap.` : ''
  );
  const [messages, setMessages] = useState([]);

  const suggestedQuestions = useMemo(() => {
    const nextTopicTitle = snapshot?.nextIncompleteItem?.title;
    const currentPhaseTitle = snapshot?.currentPhase?.shortTitle;

    return [
      nextTopicTitle ? `Explain this topic: ${nextTopicTitle}` : 'Explain this topic',
      currentPhaseTitle
        ? `Help me understand my current phase (${currentPhaseTitle})`
        : 'Help me understand my current phase',
      'Give me a practice question',
      nextTopicTitle
        ? `Explain my next roadmap task: ${nextTopicTitle}`
        : 'Explain my next roadmap task',
    ];
  }, [snapshot]);

  const sendPrompt = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const studentMessage = {
      id: `user-${Date.now()}`,
      role: 'student',
      text: trimmed,
      createdAt: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
    };

    const tutorPlaceholderReply = {
      id: `tutor-${Date.now() + 1}`,
      role: 'system',
      text:
        'Gemini AI tutor is not connected yet. Your question and learning context (career, current phase, and roadmap progress) are staged here for the upcoming Gemini API integration—no simulated AI answer was generated.',
      contextSummary: {
        career: career?.title || 'No career selected yet',
        phase: snapshot?.currentPhase?.title || 'No active phase',
        nextTopic: snapshot?.nextIncompleteItem?.title || 'None queued',
      },
      createdAt: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, studentMessage, tutorPlaceholderReply]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendPrompt(input);
  };

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-dark-700">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-dark-50 flex items-center gap-2.5">
            <Bot className="w-6 h-6 text-primary-400" aria-hidden="true" />
            Smart Tutor
          </h1>
          <p className="mt-1 text-sm text-dark-400">
            Dedicated learning assistant workspace linked to your career and roadmap context.
          </p>
        </div>
        <Badge variant="outline" size="sm">
          Gemini Integration Ready
        </Badge>
      </div>

      {/* Honest Integration Notice */}
      <div className="flex items-start gap-3 rounded-xl border border-dark-700 bg-dark-900 px-4 py-3 text-xs sm:text-sm text-dark-300">
        <Info className="w-4 h-4 text-primary-400 shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <strong className="text-dark-100">Tutor API Not Connected Yet:</strong>{' '}
          Smart Tutor is currently a structured UI workspace. Once Gemini is connected, prompts will automatically include your career track, active roadmap phase, and skill profile.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Context Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          <Card className="p-5 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-dark-400 flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-primary-400" aria-hidden="true" />
              Current Career Context
            </h2>
            {career ? (
              <>
                <p className="text-base font-display font-semibold text-dark-50">
                  {career.title}
                </p>
                <p className="text-xs text-dark-400 leading-relaxed">
                  {career.shortDescription}
                </p>
                {studentSkills.length > 0 && (
                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {studentSkills.slice(0, 6).map((skill) => (
                      <Badge key={skill} variant="default" size="sm">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="space-y-2.5">
                <p className="text-xs text-dark-400">
                  No career selected yet. Choose a career path so Smart Tutor has your target context.
                </p>
                <Link to="/career-recommendations" className="inline-block">
                  <Button variant="secondary" size="sm">Choose Career</Button>
                </Link>
              </div>
            )}
          </Card>

          <Card className="p-5 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-dark-400 flex items-center gap-1.5">
              <Map className="w-4 h-4 text-primary-400" aria-hidden="true" />
              Current Roadmap Context
            </h2>
            {snapshot ? (
              <>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-dark-300 font-medium">Progress</span>
                  <span className="font-mono font-semibold text-primary-400">
                    {snapshot.overallPercent}% ({snapshot.completedTasks}/{snapshot.totalTasks})
                  </span>
                </div>
                {snapshot.currentPhase && (
                  <div className="rounded-lg border border-dark-700 bg-dark-950/70 p-3 space-y-1">
                    <span className="text-[11px] text-dark-400">Current Phase</span>
                    <p className="text-xs font-semibold text-dark-100">
                      {snapshot.currentPhase.title}
                    </p>
                  </div>
                )}
                {snapshot.nextIncompleteItem && (
                  <div className="rounded-lg border border-dark-700 bg-dark-950/70 p-3 space-y-1">
                    <span className="text-[11px] text-dark-400">Next Incomplete Task</span>
                    <p className="text-xs font-semibold text-dark-100">
                      {snapshot.nextIncompleteItem.title}
                    </p>
                  </div>
                )}
                <Link to={`/career-roadmap/${snapshot.careerId}`} className="inline-flex items-center gap-1 text-xs font-medium text-primary-400 hover:underline pt-1">
                  Open Roadmap <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </>
            ) : (
              <p className="text-xs text-dark-400">
                Start your roadmap to attach phase and task context here.
              </p>
            )}
          </Card>
        </div>

        {/* Right Chat Workspace */}
        <Card className="lg:col-span-8 p-5 flex flex-col min-h-[520px]">
          <div className="pb-4 border-b border-dark-700">
            <p className="text-xs font-semibold uppercase tracking-wider text-dark-400 mb-2.5 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-primary-400" aria-hidden="true" />
              Suggested Questions
            </p>
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((question) => (
                <button
                  key={question}
                  type="button"
                  onClick={() => sendPrompt(question)}
                  className="px-3 py-1.5 rounded-lg border border-dark-700 bg-dark-950/80 text-xs text-dark-200 hover:border-primary-400/50 hover:text-primary-400 transition-colors cursor-pointer text-left"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Message Thread */}
          <div className="flex-1 py-5 space-y-4 overflow-y-auto max-h-[380px]">
            {messages.length === 0 ? (
              <div className="h-full min-h-[220px] flex flex-col items-center justify-center text-center px-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-dark-950 border border-dark-700 text-primary-400 mb-3">
                  <Bot className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-semibold text-dark-100">
                  Ready for your question
                </h3>
                <p className="mt-1.5 text-xs text-dark-400 max-w-md leading-relaxed">
                  Click any suggested question above or type a topic below. When Gemini API is enabled, answers will adapt to your active roadmap and current skill level.
                </p>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${
                    msg.role === 'student' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {msg.role === 'system' && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-400/15 border border-primary-400/30 text-primary-400">
                      <Bot className="w-4 h-4" aria-hidden="true" />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-xl px-4 py-3 text-sm border ${
                      msg.role === 'student'
                        ? 'bg-primary-400/12 border-primary-400/30 text-dark-50'
                        : 'bg-dark-950 border-dark-700 text-dark-300'
                    }`}
                  >
                    <p className="leading-relaxed">{msg.text}</p>
                    {msg.contextSummary && (
                      <div className="mt-2.5 pt-2.5 border-t border-dark-700/80 text-[11px] text-dark-400 space-y-0.5">
                        <div>Career: {msg.contextSummary.career}</div>
                        <div>Phase: {msg.contextSummary.phase}</div>
                        <div>Next Topic: {msg.contextSummary.nextTopic}</div>
                      </div>
                    )}
                    <span className="block mt-1.5 text-[10px] font-mono text-dark-500">
                      {msg.createdAt}
                    </span>
                  </div>

                  {msg.role === 'student' && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-dark-800 border border-dark-700 text-dark-200">
                      <User className="w-4 h-4" aria-hidden="true" />
                    </div>
                  )}
                </div>
              ))
            )}
          </div>

          {/* Message Input */}
          <form onSubmit={handleSubmit} className="pt-4 border-t border-dark-700 flex items-center gap-2.5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about a topic, phase, or practice exercise..."
              aria-label="Message Smart Tutor"
              className="flex-1 px-4 py-2.5 text-sm rounded-xl bg-dark-950 border border-dark-700 text-dark-100 placeholder-dark-500 focus:outline-none focus:border-primary-400/60"
            />
            <Button type="submit" size="md" rightIcon={<Send className="w-4 h-4" />} disabled={!input.trim()}>
              Send
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default SmartTutor;
