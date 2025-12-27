import React from 'react';
import ReactECharts from 'echarts-for-react';
import { useAuth } from '../../contexts/AuthContext';
import { Appointment } from '../../types';
import { useAppointmentContext } from '../../contexts/AppointmentContext';

interface AppointmentsByTypeChartProps {
  appointments: Appointment[];
}

const AppointmentsByTypeChart: React.FC<AppointmentsByTypeChartProps> = ({ appointments }) => {
  const { theme } = useAuth();
  const { atendimentoTypes } = useAppointmentContext();

  const data = atendimentoTypes.map(type => ({
    name: type.name,
    value: appointments.filter(appt => appt.atendimentoType.id === type.id && appt.status !== 'cancelado').length,
  }));

  const option = {
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b}: {c} ({d}%)'
    },
    legend: {
      orient: 'vertical',
      left: 10,
      top: 20,
      data: data.map(d => d.name),
      textStyle: {
        color: theme === 'dark' ? '#ccc' : '#333'
      }
    },
    series: [
      {
        name: 'Tipo de Atendimento',
        type: 'pie',
        radius: ['50%', '70%'],
        avoidLabelOverlap: false,
        label: {
          show: false,
          position: 'center'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: '30',
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: false
        },
        data: data
      }
    ]
  };

  return <ReactECharts option={option} style={{ height: 300 }} theme={theme === 'dark' ? 'dark' : 'light'} />;
};

export default AppointmentsByTypeChart;
