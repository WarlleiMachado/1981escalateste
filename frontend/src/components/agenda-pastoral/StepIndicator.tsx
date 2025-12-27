import React from 'react';

interface StepIndicatorProps {
    currentStep: number;
}

const steps = [
    { id: 1, name: 'Atendimento' },
    { id: 2, name: 'Data e Hora' },
    { id: 3, name: 'Seus Dados' },
    { id: 4, name: 'Confirmação' },
];

const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep }) => {
    return (
        <nav aria-label="Progress">
            <ol role="list" className="flex items-center justify-center">
                {steps.map((step, stepIdx) => (
                    <li key={step.name} className={`relative ${stepIdx !== steps.length - 1 ? 'pr-8 sm:pr-20' : ''}`}>
                        {currentStep > step.id ? (
                            <>
                                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                                    <div className="h-0.5 w-full bg-primary" />
                                </div>
                                <div
                                    className="relative flex h-8 w-8 items-center justify-center bg-primary rounded-full"
                                >
                                    <svg className="h-5 w-5 text-primary-foreground" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                        <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.052-.143z" clipRule="evenodd" />
                                    </svg>
                                    <span className="absolute -bottom-7 w-max text-xs text-muted-foreground font-medium">{step.name}</span>
                                </div>
                            </>
                        ) : currentStep === step.id ? (
                            <>
                                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                                    <div className="h-0.5 w-full bg-secondary" />
                                </div>
                                <div
                                    className="relative flex h-8 w-8 items-center justify-center bg-card border-2 border-primary rounded-full"
                                    aria-current="step"
                                >
                                    <span className="h-2.5 w-2.5 bg-primary rounded-full" aria-hidden="true" />
                                    <span className="absolute -bottom-7 w-max text-xs text-primary font-bold">{step.name}</span>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                                    <div className="h-0.5 w-full bg-secondary" />
                                </div>
                                <div
                                    className="relative flex h-8 w-8 items-center justify-center bg-card border-2 border-border rounded-full"
                                >
                                    <span className="absolute -bottom-7 w-max text-xs text-muted-foreground">{step.name}</span>
                                </div>
                            </>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    );
};

export default StepIndicator;
