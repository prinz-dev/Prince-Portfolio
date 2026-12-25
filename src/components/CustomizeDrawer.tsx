import { useEffect, useState } from 'react';
import { ImagePlus, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import type {
  PortfolioData,
  ProjectCategoryValue,
  ProjectItem,
} from '../data/defaultPortfolio';
import { validateProfileFields } from '../utils/portfolio';

interface CustomizeDrawerProps {
  open: boolean;
  data: PortfolioData;
  onClose: () => void;
  onSaveProfile: (nextProfile: PortfolioData['profile']) => void;
  onAddProject: (project: ProjectItem) => void;
  onDeleteProject: (projectId: string) => void;
  onResetDefaults: () => void;
}

const CATEGORY_OPTIONS: ProjectCategoryValue[] = [
  'Web Apps',
  'Landing Pages',
  'UI Systems',
  'Experiments',
];

export default function CustomizeDrawer({
  open,
  data,
  onClose,
  onSaveProfile,
  onAddProject,
  onDeleteProject,
  onResetDefaults,
}: CustomizeDrawerProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'projects'>('profile');
  const [profileDraft, setProfileDraft] = useState(data.profile);
  const [profileErrors, setProfileErrors] = useState<Record<string, string>>({});
  const [savedNotice, setSavedNotice] = useState(false);

  const [projectTitle, setProjectTitle] = useState('');
  const [projectCategory, setProjectCategory] =
    useState<ProjectCategoryValue>('Web Apps');
  const [projectYear, setProjectYear] = useState('2026');
  const [projectStack, setProjectStack] = useState('HTML5 · CSS · JavaScript');
  const [projectSummary, setProjectSummary] = useState('');
  const [projectError, setProjectError] = useState('');

  useEffect(() => {
    setProfileDraft(data.profile);
  }, [data.profile, open]);

  useEffect(() => {
    if (!open) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handlePortraitUpload = (
    event: React.ChangeEvent<HTMLInputElement>,
    target: 'primary' | 'hover'
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      if (target === 'primary') {
        setProfileDraft((prev) => ({ ...prev, heroImageUrl: result }));
      } else {
        setProfileDraft((prev) => ({ ...prev, heroHoverImageUrl: result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleProfileSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const errors = validateProfileFields(profileDraft);
    setProfileErrors(errors);
    if (Object.keys(errors).length > 0) return;

    onSaveProfile(profileDraft);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2200);
  };

  const handleAddProjectSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!projectTitle.trim() || projectSummary.trim().length < 10) {
      setProjectError('Enter a project title and a short description (at least 10 characters).');
      return;
    }

    const newProject: ProjectItem = {
      id: `custom-${Date.now()}`,
      title: projectTitle.trim(),
      category: projectCategory,
      year: projectYear.trim() || '2026',
      stack: projectStack.trim() || 'HTML · CSS · JS',
      summary: projectSummary.trim(),
      challenge: 'Built to solve a real user need with clear layout and fast load performance.',
      approach: 'Structured with semantic HTML landmarks, responsive CSS Grid, and modular JavaScript.',
      outcome: 'Published as part of my personal portfolio showcase.',
      liveUrl: 'https://example.com',
      repoUrl: data.profile.githubUrl || 'https://github.com',
      imageAlt: `${projectTitle.trim()} project preview card`,
      client: 'Personal Project',
      role: 'Design & Development',
    };

    onAddProject(newProject);
    setProjectTitle('');
    setProjectSummary('');
    setProjectError('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Customize portfolio"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-lg flex-col border-l border-[#262433] bg-[#0F0E15] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#262433] bg-[#13121A] px-6 py-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#F5F4F9]">
              Customize Portfolio
            </h2>
            <p className="text-xs text-[#948FA5]">
              Changes save automatically in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close customization panel"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#262433] text-[#F5F4F9] hover:bg-[#1B1926]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-[#262433] bg-[#13121A] px-6 py-3">
          <div className="inline-flex rounded-lg bg-[#1B1926] p-1" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'profile'}
              onClick={() => setActiveTab('profile')}
              className={`rounded-md px-4 py-1.5 text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === 'profile'
                  ? 'bg-[#28253A] text-[#F5F4F9]'
                  : 'text-[#948FA5] hover:text-[#F5F4F9]'
              }`}
            >
              Profile Details
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'projects'}
              onClick={() => setActiveTab('projects')}
              className={`rounded-md px-4 py-1.5 text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === 'projects'
                  ? 'bg-[#28253A] text-[#F5F4F9]'
                  : 'text-[#948FA5] hover:text-[#F5F4F9]'
              }`}
            >
              Projects ({data.projects.length})
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {activeTab === 'profile' ? (
            <form id="profile-edit-form" onSubmit={handleProfileSubmit} className="space-y-4">
              <div>
                <label htmlFor="profile-name" className="block text-sm font-medium text-[#F5F4F9]">
                  Display Name (also shown behind hero portrait)
                </label>
                <input
                  id="profile-name"
                  type="text"
                  value={profileDraft.name}
                  onChange={(e) => setProfileDraft({ ...profileDraft, name: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#2C293D] bg-[#13121A] px-3.5 py-2.5 text-sm text-[#F5F4F9]"
                />
                {profileErrors.name && (
                  <p className="mt-1 text-xs text-rose-400">{profileErrors.name}</p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="profile-role" className="block text-sm font-medium text-[#F5F4F9]">
                    Title / Role
                  </label>
                  <input
                    id="profile-role"
                    type="text"
                    value={profileDraft.role}
                    onChange={(e) => setProfileDraft({ ...profileDraft, role: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-[#2C293D] bg-[#13121A] px-3.5 py-2.5 text-sm text-[#F5F4F9]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="profile-location"
                    className="block text-sm font-medium text-[#F5F4F9]"
                  >
                    Subtitle / Focus
                  </label>
                  <input
                    id="profile-location"
                    type="text"
                    value={profileDraft.location}
                    onChange={(e) => setProfileDraft({ ...profileDraft, location: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-[#2C293D] bg-[#13121A] px-3.5 py-2.5 text-sm text-[#F5F4F9]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="profile-email" className="block text-sm font-medium text-[#F5F4F9]">
                  Contact Email
                </label>
                <input
                  id="profile-email"
                  type="email"
                  value={profileDraft.email}
                  onChange={(e) => setProfileDraft({ ...profileDraft, email: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#2C293D] bg-[#13121A] px-3.5 py-2.5 text-sm text-[#F5F4F9]"
                />
                {profileErrors.email && (
                  <p className="mt-1 text-xs text-rose-400">{profileErrors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="profile-headline"
                  className="block text-sm font-medium text-[#F5F4F9]"
                >
                  Hero Headline
                </label>
                <textarea
                  id="profile-headline"
                  rows={2}
                  value={profileDraft.headline}
                  onChange={(e) => setProfileDraft({ ...profileDraft, headline: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#2C293D] bg-[#13121A] px-3.5 py-2.5 text-sm text-[#F5F4F9]"
                />
                {profileErrors.headline && (
                  <p className="mt-1 text-xs text-rose-400">{profileErrors.headline}</p>
                )}
              </div>

              <div>
                <label htmlFor="profile-bio" className="block text-sm font-medium text-[#F5F4F9]">
                  Short Intro Bio
                </label>
                <textarea
                  id="profile-bio"
                  rows={3}
                  value={profileDraft.bio}
                  onChange={(e) => setProfileDraft({ ...profileDraft, bio: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#2C293D] bg-[#13121A] px-3.5 py-2.5 text-sm text-[#F5F4F9]"
                />
              </div>

              {/* Portrait image replacement */}
              <div className="space-y-3 rounded-xl border border-[#262433] bg-[#13121A] p-4">
                <p className="text-sm font-medium text-[#F5F4F9]">Hero Portraits</p>
                <p className="text-xs leading-relaxed text-[#948FA5]">
                  Optionally upload your own transparent PNG cutout for the front portrait and hover portrait.
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#2C293D] bg-[#1B1926] px-3 py-2 text-xs font-medium text-[#F5F4F9] transition-colors hover:border-[#7C6CF6]">
                    <ImagePlus className="h-4 w-4 text-[#A295FF]" />
                    Main Cutout
                    <input
                      type="file"
                      accept="image/png,image/webp,image/jpeg"
                      onChange={(e) => handlePortraitUpload(e, 'primary')}
                      className="sr-only"
                    />
                  </label>
                  <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#2C293D] bg-[#1B1926] px-3 py-2 text-xs font-medium text-[#F5F4F9] transition-colors hover:border-[#7C6CF6]">
                    <ImagePlus className="h-4 w-4 text-[#C7C2DE]" />
                    Hover Cutout
                    <input
                      type="file"
                      accept="image/png,image/webp,image/jpeg"
                      onChange={(e) => handlePortraitUpload(e, 'hover')}
                      className="sr-only"
                    />
                  </label>
                </div>
              </div>

              <div>
                <label htmlFor="profile-github" className="block text-sm font-medium text-[#F5F4F9]">
                  GitHub URL
                </label>
                <input
                  id="profile-github"
                  type="url"
                  value={profileDraft.githubUrl}
                  onChange={(e) => setProfileDraft({ ...profileDraft, githubUrl: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#2C293D] bg-[#13121A] px-3.5 py-2.5 text-sm text-[#F5F4F9]"
                />
              </div>

              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-lg bg-[#7C6CF6] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#6A5AE6]"
                >
                  Save Changes
                </button>
                {savedNotice && (
                  <span className="text-sm font-medium text-[#A295FF]" role="status">
                    Saved
                  </span>
                )}
              </div>
            </form>
          ) : (
            <div className="space-y-8">
              <form
                onSubmit={handleAddProjectSubmit}
                className="space-y-4 border-b border-[#262433] pb-6"
              >
                <h3 className="font-display text-base font-semibold text-[#F5F4F9]">
                  Add a New Project
                </h3>

                <div>
                  <label
                    htmlFor="new-project-title"
                    className="block text-sm font-medium text-[#F5F4F9]"
                  >
                    Project Title
                  </label>
                  <input
                    id="new-project-title"
                    type="text"
                    value={projectTitle}
                    onChange={(e) => setProjectTitle(e.target.value)}
                    placeholder="e.g. Portfolio v1 Landing Page"
                    className="mt-1.5 w-full rounded-lg border border-[#2C293D] bg-[#13121A] px-3.5 py-2.5 text-sm text-[#F5F4F9]"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="new-project-category"
                      className="block text-sm font-medium text-[#F5F4F9]"
                    >
                      Category
                    </label>
                    <select
                      id="new-project-category"
                      value={projectCategory}
                      onChange={(e) => setProjectCategory(e.target.value as ProjectCategoryValue)}
                      className="mt-1.5 w-full rounded-lg border border-[#2C293D] bg-[#13121A] px-3.5 py-2.5 text-sm text-[#F5F4F9]"
                    >
                      {CATEGORY_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="new-project-year"
                      className="block text-sm font-medium text-[#F5F4F9]"
                    >
                      Year
                    </label>
                    <input
                      id="new-project-year"
                      type="text"
                      value={projectYear}
                      onChange={(e) => setProjectYear(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#2C293D] bg-[#13121A] px-3.5 py-2.5 text-sm tabular-nums text-[#F5F4F9]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="new-project-stack"
                    className="block text-sm font-medium text-[#F5F4F9]"
                  >
                    Stack
                  </label>
                  <input
                    id="new-project-stack"
                    type="text"
                    value={projectStack}
                    onChange={(e) => setProjectStack(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#2C293D] bg-[#13121A] px-3.5 py-2.5 text-sm text-[#F5F4F9]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="new-project-summary"
                    className="block text-sm font-medium text-[#F5F4F9]"
                  >
                    Summary
                  </label>
                  <textarea
                    id="new-project-summary"
                    rows={2}
                    value={projectSummary}
                    onChange={(e) => setProjectSummary(e.target.value)}
                    placeholder="Briefly describe what you built and how it works."
                    className="mt-1.5 w-full rounded-lg border border-[#2C293D] bg-[#13121A] px-3.5 py-2.5 text-sm text-[#F5F4F9]"
                  />
                </div>

                {projectError && <p className="text-xs text-rose-400">{projectError}</p>}

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#7C6CF6] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#6A5AE6]"
                >
                  <Plus className="h-4 w-4" />
                  Add Project
                </button>
              </form>

              <div className="space-y-3">
                <h3 className="font-display text-base font-semibold text-[#F5F4F9]">
                  Current Projects
                </h3>
                <ul className="divide-y divide-[#262433] border-y border-[#262433]">
                  {data.projects.map((project) => (
                    <li key={project.id} className="flex items-center justify-between gap-3 py-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#F5F4F9]">
                          {project.title}
                        </p>
                        <p className="text-xs text-[#948FA5]">
                          {project.category} · <span className="tabular-nums">{project.year}</span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteProject(project.id)}
                        aria-label={`Delete project ${project.title}`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#948FA5] transition-colors hover:bg-rose-950/50 hover:text-rose-300"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-[#262433] bg-[#13121A] px-6 py-4">
          <button
            type="button"
            onClick={onResetDefaults}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#B8B4C6] transition-colors hover:text-[#F5F4F9]"
          >
            <RotateCcw className="h-4 w-4" />
            Reset defaults
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#2C293D] px-4 py-2 text-sm font-medium text-[#F5F4F9] hover:bg-[#1B1926]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
