import React from 'react';
import ReactECharts from 'echarts-for-react';
import { useAuth } from '../../contexts/AuthContext';
import { Appointment, User } from '../../types';
import { useThemeCustomization } from '../../contexts/ThemeCustomizationContext';

interface AppointmentsByPastorChartProps {
  appointments: Appointment[];
  pastors: User[];
}

const AppointmentsByPastorChart: React.FC<AppointmentsByPastorChartProps> = ({ appointments, pastors }) => {
  const { theme } = useAuth();
  const { accentColor } = useThemeCustomization();

  const data = pastors.map(pastor => ({
    name: pastor.name,
    value: appointments.filter(appt => appt.pastor.id === pastor.id && appt.status !== 'cancelado').length,
  }));

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    xAxis: {
      type: 'category',
      data: data.map(d => d.name),
      axisLabel: {
        color: theme === 'dark' ? '#ccc' : '#333'
      }
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        color: theme === 'dark' ? '#ccc' : '#333'
      },
      splitLine: {
          lineStyle: {
            color: theme === 'dark' ? '#2A2A2A' : '#F5F4F1'
          }
        }
    },
    series: [{
      data: data.map(d => d.value),
      type: 'bar',
      itemStyle: {
        color: accentColor
      }
    }]
  };

  return <ReactECharts option={option} style={{ height: 300 }} theme={theme === 'dark' ? 'dark' : 'light'} />;
};

export default AppointmentsByPastorChart;
