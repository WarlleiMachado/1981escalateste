import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import BookingFlow from '@/components/agenda-pastoral/BookingFlow';
import useLocalStorage from '@/hooks/useLocalStorage';
import {
  INITIAL_APPOINTMENT_TYPES,
  INITIAL_PASTORAL_TEAM,
  INITIAL_APPOINTMENT_TOPICS,
  INITIAL_LOCATIONS,
  INITIAL_SETTINGS
} from '@/constants/agenda';
import { AppointmentType, PastoralTeamMember, AppointmentTopic, AppSettings, Location } from '@/types/agenda';

export default function AgendaPastoral() {
  const [appointmentTypes] = useLocalStorage<AppointmentType[]>('pastoral_appointment_types', INITIAL_APPOINTMENT_TYPES);
  const [pastoralTeam] = useLocalStorage<PastoralTeamMember[]>('pastoral_team', INITIAL_PASTORAL_TEAM);
  const [appointmentTopics] = useLocalStorage<AppointmentTopic[]>('pastoral_appointment_topics', INITIAL_APPOINTMENT_TOPICS);
  const [locations] = useLocalStorage<Location[]>('pastoral_locations', INITIAL_LOCATIONS);
  const [appSettings] = useLocalStorage<AppSettings>('pastoral_app_settings', INITIAL_SETTINGS);

  return (
    <MainLayout>
      <div className="container py-8 px-4 flex justify-center">
        <main className="w-full max-w-4xl bg-white dark:bg-dark-800/80 dark:backdrop-blur-sm rounded-2xl shadow-xl border border-sand-200/80 dark:border-dark-700/60 overflow-hidden relative transition-colors duration-300">
          <BookingFlow
            appointmentTypes={appointmentTypes}
            pastoralTeam={pastoralTeam}
            appointmentTopics={appointmentTopics}
            locations={locations}
            appSettings={appSettings}
          />
        </main>
      </div>
    </MainLayout>
  );
}
