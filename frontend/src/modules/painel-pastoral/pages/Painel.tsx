import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useOutletContext } from 'react-router-dom';
import { TrendingUp, Clock, CheckCircle, CheckSquare } from 'lucide-react';
import AppointmentCard from '../components/appointments/AppointmentCard';
import ActivityFeed from '../components/ActivityFeed';
import Card from '../components/ui/Card';
import { useAuth } from '../contexts/AuthContext';
import { useAppointmentContext } from '../contexts/AppointmentContext';
import { useMemberContext } from '../contexts/MemberContext';
import { useTaskContext } from '../contexts/TaskContext';
import { isToday, isThisWeek } from 'date-fns';
import WeeklyAppointmentsChart from '../components/dashboard/WeeklyAppointmentsChart';
import DailyVerse from '../components/dashboard/DailyVerse';
import BirthdayList from '../components/dashboard/BirthdayList';
import WeatherWidget from '../components/dashboard/WeatherWidget';
import { Member } from '../types';

const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.4,
    },
  },
};

const Painel: React.FC = () => {
  const { searchTerm } = useOutletContext<{ searchTerm: string }>();
  const { user } = useAuth();
  const { appointments } = useAppointmentContext();
  const { members } = useMemberContext();
  const { tasks } = useTaskContext();

  const isAdmin = user?.role === 'pastor' && (user?.pastorType === 'Titular' || user?.pastorType === 'Presidente');

  const relevantAppointments = useMemo(() => {
    if (!user) return [];
    if (isAdmin) return appointments;
    return appointments.filter(a => a.pastor.id === user.id);
  }, [appointments, user, isAdmin]);

  const stats = useMemo(() => {
    const appointmentsToday = relevantAppointments.filter(a => isToday(new Date(a.startTime))).length;
    const appointmentsWeek = relevantAppointments.filter(a => isThisWeek(new Date(a.startTime), { weekStartsOn: 1 })).length;
    const pendingRequests = relevantAppointments.filter(a => a.status === 'pendente').length + (isAdmin ? members.filter(m => m.status === 'pendente').length : 0);
    const activeMembers = members.filter(m => m.status === 'aprovado').length;
    const pendingTasks = tasks.filter(t => !t.completed).length;

    return { appointmentsToday, appointmentsWeek, pendingRequests, activeMembers, pendingTasks };
  }, [relevantAppointments, members, isAdmin, tasks]);


  const statCards = [
    { title: 'Atendimentos Hoje', value: stats.appointmentsToday, icon: Clock, iconBg: 'bg-primary/10', iconColor: 'text-primary' },
    { title: 'Na Semana', value: stats.appointmentsWeek, icon: TrendingUp, iconBg: 'bg-accent/10', iconColor: 'text-accent' },
    { title: 'Tarefas Pendentes', value: stats.pendingTasks, icon: CheckSquare, iconBg: 'bg-primary/10', iconColor: 'text-primary' },
    { title: 'Membros Ativos', value: stats.activeMembers, icon: CheckCircle, iconBg: 'bg-green-500/10', iconColor: 'text-green-500' },
  ];

  const filteredAppointments = useMemo(() => {
    const upcoming = relevantAppointments
      .filter(a => new Date(a.startTime) >= new Date() && a.status !== 'cancelado')
      .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());

    if (!searchTerm) return upcoming;

    return upcoming.filter(appt =>
      appt.member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appt.atendimentoType.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [relevantAppointments, searchTerm]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return 'Bom Dia!';
    if (hour >= 12 && hour < 18) return 'Boa Tarde!';
    return 'Boa Noite!';
  };

  return (
    <motion.div
      key="painel"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 flex flex-col space-y-6">
          <div>
            <h1 className="text-xl md:text-3xl tracking-tight font-bold text-accent mb-2">
              {getGreeting()}
            </h1>
            <p className="text-lg text-charcoal-500 dark:text-gray-400">
              Graça e paz, {user?.name}!
            </p>
          </div>

          <div className="w-full sm:max-w-md">
            <WeatherWidget />
          </div>
        </div>

        <div className="lg:col-span-1">
          <DailyVerse />
        </div>
      </div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {statCards.map((cardItem) => (
          <Card key={cardItem.title} variants={itemVariants} className="!p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-charcoal-500 dark:text-gray-400 text-sm font-medium mb-1">
                  {cardItem.title}
                </p>
                <p className="text-3xl font-bold text-charcoal-900 dark:text-white">
                  {cardItem.value}
                </p>
              </div>
              <div className={`p-3 rounded-xl ${cardItem.iconBg}`}>
                <cardItem.icon size={24} className={cardItem.iconColor} />
              </div>
            </div>
          </Card>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h2 className="text-section font-bold text-charcoal-900 dark:text-white mb-6">
              Próximos Atendimentos
            </h2>
            <motion.div
              className="space-y-4"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {filteredAppointments.length > 0 ? (
                filteredAppointments.slice(0, 3).map((appt) => (
                  <AppointmentCard key={appt.id} appointment={appt} variants={itemVariants} />
                ))
              ) : (
                <Card className="text-center py-10">
                  <p className="text-charcoal-500 dark:text-gray-400">Nenhum atendimento futuro encontrado.</p>
                </Card>
              )}
            </motion.div>
          </div>
          <WeeklyAppointmentsChart appointments={relevantAppointments} />
        </div>

        <div className="lg:col-span-1 space-y-8">
          <BirthdayList members={members as Member[]} />
          <ActivityFeed />
        </div>
      </div>
    </motion.div>
  );
};

export default Painel;
