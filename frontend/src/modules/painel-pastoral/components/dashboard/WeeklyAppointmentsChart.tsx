import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { useThemeCustomization } from '../../contexts/ThemeCustomizationContext';
import { useAuth } from '../../contexts/AuthContext';
import { subDays, format, isSameDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import Card from '../ui/Card';
import { Appointment } from '../../types';

interface WeeklyAppointmentsChartProps {
  appointments: Appointment[];
}

const WeeklyAppointmentsChart: React.FC<WeeklyAppointmentsChartProps> = ({ appointments }) => {
  const { accentColor } = useThemeCustomization();
  const { theme } = useAuth();

  const chartData = useMemo(() => {
    const last7Days = Array.from({ length: 7 }).map((_, i) => subDays(new Date(), i)).reverse();
    
    const data = last7Days.map(day => {
      const count = appointments.filter(appt => isSameDay(new Date(appt.startTime), day) && appt.status !== 'cancelado').length;
      return {
        day: format(day, 'eee', { locale: ptBR }),
        count: count,
      };
    });

    return {
      labels: data.map(d => d.day),
      values: data.map(d => d.count),
    };
  }, [appointments]);

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: [
      {
        type: 'category',
        data: chartData.labels,
        axisTick: {
          alignWithLabel: true
        },
        axisLabel: {
          color: theme === 'dark' ? '#8A8A8A' : '#6A6A6A',
          textTransform: 'capitalize',
        }
      }
    ],
    yAxis: [
      {
        type: 'value',
        axisLabel: {
          color: theme === 'dark' ? '#8A8A8A' : '#6A6A6A'
        },
        splitLine: {
          lineStyle: {
            color: theme === 'dark' ? '#2A2A2A' : '#F5F4F1'
          }
        }
      }
    ],
    series: [
      {
        name: 'Atendimentos',
        type: 'bar',
        barWidth: '60%',
        data: chartData.values,
        itemStyle: {
          color: accentColor,
          borderRadius: [4, 4, 0, 0]
        }
      }
    ]
  };

  return (
    <Card>
      <h2 className="text-xl font-bold text-charcoal-900 dark:text-white mb-4">Atendimentos na Semana</h2>
      <ReactECharts option={option} style={{ height: '250px' }} theme={theme === 'dark' ? 'dark' : 'light'} />
    </Card>
  );
};

export default WeeklyAppointmentsChart;
