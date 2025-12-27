import React, { useState, useCallback } from 'react';
import { AppointmentTopic, PastoralTeamMember, Booking, AppointmentType, AppSettings, Location } from '@/types/agenda';
import ServiceSelector from './ServiceSelector';
import TimeSelector from './TimeSelector';
import UserInfoForm from './UserInfoForm';
import Confirmation from './Confirmation';
import StepIndicator from './StepIndicator';

interface BookingFlowProps {
    appointmentTypes: AppointmentType[];
    appointmentTopics: AppointmentTopic[];
    pastoralTeam: PastoralTeamMember[];
    locations: Location[];
    appSettings: AppSettings;
}

const initialState: Booking = {
    appointmentTopic: null,
    pastoralTeamMember: null,
    location: null,
    date: null,
    time: null,
    userInfo: {},
};

const BookingFlow: React.FC<BookingFlowProps> = ({ appointmentTypes, appointmentTopics, pastoralTeam, locations, appSettings }) => {
    const [step, setStep] = useState(1);
    const [prevStep, setPrevStep] = useState(0);
    const [booking, setBooking] = useState<Booking>(initialState);

    const goToStep = (targetStep: number) => {
        setPrevStep(step);
        setStep(targetStep);
    };

    const handleSelect = useCallback((appointmentTopic: AppointmentTopic, pastoralTeamMember: PastoralTeamMember, location: Location) => {
        setBooking(prev => ({ ...initialState, appointmentTopic, pastoralTeamMember, location }));
        goToStep(2);
    }, []);

    const handleTimeSelect = useCallback((date: Date, time: string) => {
        setBooking(prev => ({ ...prev, date, time }));
        goToStep(3);
    }, []);

    const handleUserInfoSubmit = useCallback((userInfo: { [key: string]: string | string[] }) => {
        setBooking(prev => ({ ...prev, userInfo }));
        goToStep(4);
    }, []);

    const handleReset = useCallback(() => {
        setBooking(initialState);
        goToStep(1);
    }, []);

    const renderStep = () => {
        const customFields = booking.appointmentTopic?.customFields || [];
        switch (step) {
            case 1:
                return <ServiceSelector
                    appointmentTypes={appointmentTypes}
                    appointmentTopics={appointmentTopics}
                    pastoralTeam={pastoralTeam}
                    locations={locations}
                    onSelect={handleSelect}
                />;
            case 2:
                return booking.appointmentTopic && booking.pastoralTeamMember ? (
                    <TimeSelector
                        service={booking.appointmentTopic}
                        employee={booking.pastoralTeamMember}
                        onTimeSelect={handleTimeSelect}
                        onBack={() => goToStep(1)}
                    />
                ) : null;
            case 3:
                return booking.date && booking.time && booking.appointmentTopic ? (
                    <UserInfoForm
                        booking={booking}
                        customFields={customFields}
                        onSubmit={handleUserInfoSubmit}
                        onBack={() => goToStep(2)}
                    />
                ) : null;
            case 4:
                return <Confirmation
                    booking={booking}
                    customFields={customFields}
                    onReset={handleReset}
                    redirectUrl={appSettings.redirectUrl}
                />;
            default:
                return <ServiceSelector
                    appointmentTypes={appointmentTypes}
                    appointmentTopics={appointmentTopics}
                    pastoralTeam={pastoralTeam}
                    locations={locations}
                    onSelect={handleSelect}
                />;
        }
    };

    const animationClass = step > prevStep ? 'animate-slide-fade-in-right' : 'animate-slide-fade-in-left';

    return (
        <div className="p-6 sm:p-8 md:p-10">
            <h1 className="text-3xl font-bold text-foreground text-center mb-2">Agenda Pastoral</h1>
            <p className="text-muted-foreground text-center mb-8">Siga os passos para agendar seu atendimento.</p>
            <StepIndicator currentStep={step} />
            <div className="mt-8">
                <div key={step} className={animationClass}>
                    {renderStep()}
                </div>
            </div>
        </div>
    );
}

export default BookingFlow;
