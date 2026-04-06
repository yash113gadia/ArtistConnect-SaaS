import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useProjectStore } from '../store/projectStore';
import StepTopic from '../components/wizard/StepTopic';
import StepScript from '../components/wizard/StepScript';
import StepImages from '../components/wizard/StepImages';
import StepVideos from '../components/wizard/StepVideos';
import StepAudio from '../components/wizard/StepAudio';
import StepReview from '../components/wizard/StepReview';
import type { Platform, ProjectScript } from '../types';

const STEP_LABELS = ['Topic', 'Script', 'Images', 'Videos', 'Audio', 'Review'];

export default function NewProject() {
  const [searchParams] = useSearchParams();
  const mode = searchParams.get('mode') || 'advanced';
  const navigate = useNavigate();

  const {
    currentProject,
    isLoading,
    pipeline,
    createProject,
    generateScript,
    generateImages,
    generateVideos,
    generateVoiceover,
    updateProject,
    quickGenerate,
  } = useProjectStore();

  const [step, setStep] = useState(0);

  // Quick mode: auto-chain everything
  useEffect(() => {
    if (mode === 'quick' && currentProject && step === 1) {
      quickGenerate(currentProject._id).then(() => {
        navigate(`/editor/${currentProject._id}`);
      });
    }
  }, [mode, currentProject, step]);

  const handleTopicSubmit = async (data: { title: string; topic: string; platform: Platform }) => {
    await createProject(data);
    if (mode === 'quick') {
      setStep(1); // Triggers quick generate via useEffect
    } else {
      setStep(1);
    }
  };

  const handleScriptGenerate = async () => {
    if (!currentProject) return;
    await generateScript(currentProject._id);
  };

  const handleScriptUpdate = async (script: ProjectScript) => {
    if (!currentProject) return;
    await updateProject(currentProject._id, { script });
  };

  const handleImagesGenerate = async () => {
    if (!currentProject) return;
    await generateImages(currentProject._id);
  };

  const handleVideosGenerate = async () => {
    if (!currentProject) return;
    await generateVideos(currentProject._id);
  };

  const handleVoiceoverGenerate = async (voiceId: string) => {
    if (!currentProject) return;
    await generateVoiceover(currentProject._id, voiceId);
  };

  const handleMusicSelect = async (trackId: string) => {
    if (!currentProject) return;
    await updateProject(currentProject._id, { musicTrackId: trackId } as any);
  };

  const handleOpenEditor = () => {
    if (!currentProject) return;
    navigate(`/editor/${currentProject._id}`);
  };

  // Quick mode loading state
  if (mode === 'quick' && step === 1) {
    return (
      <div className="min-h-screen pt-20 pb-12 px-4">
        <div className="max-w-2xl mx-auto text-center py-20">
          <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto animate-pulse-slow">
            <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mt-6 font-[family-name:var(--font-display)]">Quick Generating...</h2>
          <p className="text-text-muted mt-2">
            {pipeline.message || 'Creating your video...'}
          </p>
          <div className="mt-6 max-w-md mx-auto">
            <div className="w-full h-2 bg-surface-lighter rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `${pipeline.progress}%` }}
              />
            </div>
            <p className="text-sm text-text-muted mt-2 capitalize">{pipeline.step || 'initializing'}...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
          {STEP_LABELS.map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <div
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm whitespace-nowrap ${
                  i === step
                    ? 'bg-primary text-white'
                    : i < step
                    ? 'bg-primary/20 text-primary'
                    : 'bg-surface-lighter text-text-muted'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-xs">
                  {i < step ? '\u2713' : i + 1}
                </span>
                {label}
              </div>
              {i < STEP_LABELS.length - 1 && (
                <div className={`w-8 h-px ${i < step ? 'bg-primary' : 'bg-border'}`} />
              )}
            </div>
          ))}
        </div>

        {/* Steps */}
        {step === 0 && (
          <StepTopic onNext={handleTopicSubmit} loading={isLoading} />
        )}

        {step === 1 && currentProject && (
          <StepScript
            script={currentProject.script}
            isGenerating={pipeline.step === 'script' && pipeline.progress < 100}
            progress={pipeline.progress}
            message={pipeline.message}
            onGenerate={handleScriptGenerate}
            onUpdate={handleScriptUpdate}
            onNext={() => setStep(2)}
            onBack={() => setStep(0)}
          />
        )}

        {step === 2 && currentProject?.script && (
          <StepImages
            scenes={currentProject.script.scenes}
            isGenerating={pipeline.step === 'images' && pipeline.progress < 100}
            progress={pipeline.progress}
            message={pipeline.message}
            onGenerate={handleImagesGenerate}
            onNext={() => setStep(3)}
            onBack={() => setStep(1)}
          />
        )}

        {step === 3 && currentProject?.script && (
          <StepVideos
            scenes={currentProject.script.scenes}
            isGenerating={pipeline.step === 'videos' && pipeline.progress < 100}
            progress={pipeline.progress}
            message={pipeline.message}
            onGenerate={handleVideosGenerate}
            onNext={() => setStep(4)}
            onBack={() => setStep(2)}
          />
        )}

        {step === 4 && currentProject && (
          <StepAudio
            voiceoverUrl={currentProject.voiceoverUrl}
            isGenerating={pipeline.step === 'voiceover' && pipeline.progress < 100}
            progress={pipeline.progress}
            message={pipeline.message}
            onGenerateVoiceover={handleVoiceoverGenerate}
            onSelectMusic={handleMusicSelect}
            onNext={() => setStep(5)}
            onBack={() => setStep(3)}
          />
        )}

        {step === 5 && currentProject && (
          <StepReview
            project={currentProject}
            onOpenEditor={handleOpenEditor}
            onBack={() => setStep(4)}
          />
        )}
      </div>
    </div>
  );
}
