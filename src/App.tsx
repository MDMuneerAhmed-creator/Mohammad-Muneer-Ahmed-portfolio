import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { PortfolioProfile, RoomDefinition, RoomId } from './types/portfolio';
import { GALLERY_ROOMS } from './data/defaultPortfolio';
import {
  getRoomPath,
  loadSavedPortfolio,
  resetPortfolioProfile,
  resolveLegacyHashRoute,
  resolveRoomFromPathname,
  savePortfolioProfile,
} from './utils/portfolioUtils';
import { useMuseumMotion } from './hooks/useMuseumMotion';
import { TopBar } from './components/TopBar';
import { EntranceHall } from './components/EntranceHall';
import { ProjectsRoom } from './components/ProjectsRoom';
import { EngineeringRoom } from './components/EngineeringRoom';
import { ExperienceRoom } from './components/ExperienceRoom';
import { ChronologyRoom } from './components/ChronologyRoom';
import { NotesRoom } from './components/NotesRoom';
import { StatementRoom } from './components/StatementRoom';
import { ContactRoom } from './components/ContactRoom';
import { ProfileEditorDrawer } from './components/ProfileEditorDrawer';

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const [profile, setProfile] = useState<PortfolioProfile>(() =>
    loadSavedPortfolio()
  );
  const [editorOpen, setEditorOpen] = useState(false);

  const fullName = [profile.firstName, profile.middleName, profile.lastName]
    .filter(Boolean)
    .join(' ');

  const { scrollToRoom, scrollToElement } = useMuseumMotion(
    `${profile.projects.length}-${profile.chronology.length}-${profile.notes.length}`
  );

  const initialHandledRef = useRef(false);
  const skipNextPathSyncRef = useRef<string | null>(null);

  // Sync deep-link routes (/work, /engineering, /#work) on initial load or browser popstate
  useEffect(() => {
    const hashRoute = resolveLegacyHashRoute(location.hash);
    if (hashRoute && hashRoute !== location.pathname) {
      navigate(hashRoute, { replace: true });
      return;
    }

    if (skipNextPathSyncRef.current === location.pathname) {
      skipNextPathSyncRef.current = null;
      return;
    }

    const { activeRoom } = resolveRoomFromPathname(location.pathname);
    if (!initialHandledRef.current) {
      initialHandledRef.current = true;
      if (activeRoom.id !== 'hall') {
        if ('scrollRestoration' in window.history) {
          window.history.scrollRestoration = 'manual';
        }
        requestAnimationFrame(() => {
          scrollToRoom(activeRoom.id, true);
        });
        document.fonts?.ready.then(() => {
          if (window.scrollY === 0) {
            scrollToRoom(activeRoom.id, true);
          }
        });
      }
      return;
    }

    scrollToRoom(activeRoom.id, false);
  }, [location.hash, location.pathname, navigate, scrollToRoom]);

  const handleSelectRoom = useCallback(
    (roomId: RoomId) => {
      const targetPath = getRoomPath(roomId);
      if (location.pathname !== targetPath) {
        skipNextPathSyncRef.current = targetPath;
        navigate(targetPath);
      }
      scrollToRoom(roomId, false);
    },
    [location.pathname, navigate, scrollToRoom]
  );

  const handleActiveRoomChange = useCallback(
    (room: RoomDefinition) => {
      document.title =
        room.id === 'hall'
          ? `${fullName} · Portfolio`
          : `${fullName} · ${room.label}`;
    },
    [fullName]
  );

  useEffect(() => {
    document.title = `${fullName} · Portfolio`;
  }, [fullName]);

  const handleSaveProfile = (updated: PortfolioProfile) => {
    setProfile(updated);
    savePortfolioProfile(updated);
  };

  const handleResetProfile = () => {
    const restored = resetPortfolioProfile();
    setProfile(restored);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0d0f12] text-[#e6e9ec]">
        <TopBar
          fullName={fullName}
          onSelectRoom={handleSelectRoom}
          onActiveRoomChange={handleActiveRoomChange}
        />

        <main id="main-content" className="overflow-x-clip">
          <EntranceHall
            profile={profile}
            onNavigateWork={() => handleSelectRoom('work')}
          />

          <ProjectsRoom
            projects={profile.projects}
            onScrollToProject={(projectId) => scrollToElement(projectId, 84)}
          />

          <EngineeringRoom
            lead={profile.engineeringLead}
            disciplines={profile.disciplines}
          />

          <ExperienceRoom
            subtitle={profile.experienceSubtitle}
            summary={profile.experienceSummary}
            githubUrl={profile.githubUrl}
            stats={profile.experienceStats}
            items={profile.experienceItems}
            alsoOnline={profile.alsoOnline}
          />

          <ChronologyRoom
            range={profile.chronologyRange}
            entries={profile.chronology}
          />

          <NotesRoom intro={profile.notesIntro} notes={profile.notes} />

          <StatementRoom
            lead={profile.statementLead}
            paragraphs={profile.statementParagraphs}
          />

          <ContactRoom
            profile={profile}
            onOpenEditor={() => setEditorOpen(true)}
            onBackToTop={() => handleSelectRoom(GALLERY_ROOMS[0].id)}
          />
        </main>

        <ProfileEditorDrawer
          isOpen={editorOpen}
          profile={profile}
          onClose={() => setEditorOpen(false)}
          onSave={handleSaveProfile}
          onReset={handleResetProfile}
        />
      </div>
    </MotionConfig>
  );
}
