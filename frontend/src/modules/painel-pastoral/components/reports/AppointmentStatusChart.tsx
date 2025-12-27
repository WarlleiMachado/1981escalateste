import React from 'react';
import ReactECharts from 'echarts-for-react';
import { useAuth } from '../../contexts/AuthContext';
import { Appointment } from '../../types';

interface AppointmentStatusChartProps {
  appointments: Appointment[];
}

const AppointmentStatusChart: React.FC<AppointmentStatusChartProps> = ({ appointments }) => {
  const { theme } = useAuth();
  
  const statusCounts = appointments.reduce((acc, appt) => {
    const status = appt.status;
    acc[status] = (acc[status] || 0) + 1;
    return acc;
  }, {} as Record<Appointment['status'], number>);

  const data = Object.entries(statusCounts).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    value
  }));

  const option = {
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b}: {c} ({d}%)'
    },
    legend: {
      bottom: 10,
      left: 'center',
      data: data.map(d => d.name),
      textStyle: {
        color: theme === 'dark' ? '#ccc' : '#333'
      }
    },
    series: [
      {
        name: 'Status',
        type: 'pie',
        radius: '65%',
        center: ['50%', '50%'],
        selectedMode: 'single',
        data: data,
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        },
        label: {
            formatter: '{b}: {@2012}',
            color: theme === 'dark' ? '#ccc' : '#333',
        },
      }
    ]
  };

  return <ReactECharts option={option} style={{ height: 300 }} theme={theme === 'dark' ? 'dark' : 'light'} />;
};

export default AppointmentStatusChart;
