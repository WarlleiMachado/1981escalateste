import React, { useState, useMemo, useEffect } from 'react';
import { AppointmentTopic, PastoralTeamMember, AppointmentType, Location } from '@/types/agenda';
import { suggestService } from '@/services/geminiService';
import { MapPinIcon } from './icons/Icons';

interface ServiceSelectorProps {
    appointmentTypes: AppointmentType[];
    appointmentTopics: AppointmentTopic[];
    pastoralTeam: PastoralTeamMember[];
    locations: Location[];
    onSelect: (topic: AppointmentTopic, teamMember: PastoralTeamMember, location: Location) => void;
}

const ServiceSelector: React.FC<ServiceSelectorProps> = ({ appointmentTypes, appointmentTopics, pastoralTeam, locations, onSelect }) => {
    const [selectedTypeId, setSelectedTypeId] = useState<string | null>(appointmentTypes[0]?.id || null);
    const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
    const [selectedTeamMemberId, setSelectedTeamMemberId] = useState<string | null>(null);
    const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null);
    const [aiQuery, setAiQuery] = useState('');
    const [isSuggesting, setIsSuggesting] = useState(false);
    const [showAllTopics, setShowAllTopics] = useState(false);

    const filteredTopics = useMemo(() => {
        if (showAllTopics) return appointmentTopics;
        if (!selectedTypeId) return [];
        return appointmentTopics.filter(s => s.appointmentTypeId === selectedTypeId);
    }, [selectedTypeId, showAllTopics, appointmentTopics]);

    const selectedTopic = useMemo(() => {
        return appointmentTopics.find(s => s.id === selectedTopicId) || null;
    }, [selectedTopicId, appointmentTopics]);

    const availableTeamMembers = useMemo(() => {
        if (!selectedTopic) return [];
        return pastoralTeam.filter(e => selectedTopic.teamMemberIds.includes(e.id));
    }, [selectedTopic, pastoralTeam]);

    const availableLocations = useMemo(() => {
        if (!selectedTeamMemberId) return [];
        const teamMember = pastoralTeam.find(e => e.id === selectedTeamMemberId);
        if (!teamMember) return [];
        return locations.filter(loc => teamMember.locationIds.includes(loc.id));
    }, [selectedTeamMemberId, pastoralTeam, locations]);

    useEffect(() => {
        setSelectedTeamMemberId(null);
    }, [selectedTopicId]);

    useEffect(() => {
        setSelectedLocationId(null);
        if (availableTeamMembers.length === 1) {
            setSelectedTeamMemberId(availableTeamMembers[0].id);
        }
    }, [availableTeamMembers]);

    useEffect(() => {
        if (availableLocations.length === 1) {
            setSelectedLocationId(availableLocations[0].id);
        }
    }, [availableLocations]);

    const handleAiSuggest = async () => {
        if (!aiQuery) return;
        setIsSuggesting(true);
        const suggestedId = await suggestService(aiQuery, appointmentTopics);
        if (suggestedId) {
            const suggestedTopic = appointmentTopics.find(s => s.id === suggestedId);
            if (suggestedTopic) {
                setSelectedTypeId(suggestedTopic.appointmentTypeId);
                setSelectedTopicId(suggestedId);
                setShowAllTopics(false);
            }
        } else {
            // Mock success message or alert (using standard alert for now as in model)
            // alert("Não foi possível encontrar um assunto correspondente. Por favor, tente uma busca diferente ou selecione manualmente.");
        }
        setIsSuggesting(false);
    };

    const handleContinue = () => {
        const teamMember = pastoralTeam.find(e => e.id === selectedTeamMemberId);
        const location = locations.find(l => l.id === selectedLocationId);
        if (selectedTopic && teamMember && location) {
            onSelect(selectedTopic, teamMember, location);
        }
    };

    const renderPrice = (topic: AppointmentTopic) => {
        switch (topic.priceType) {
            case 'FREE':
                return <span className="font-semibold text-primary">Gratuito</span>;
            case 'DONATION':
                return <span className="font-semibold text-amber-600 dark:text-amber-400">{topic.priceDescription || 'Doação'}</span>
            case 'FIXED':
            default:
                return <span className="font-semibold text-primary dark:text-primary-foreground">R${topic.price.toFixed(2)}</span>
        }
    }

    return (
        <div className="space-y-8">
            {/* AI Search */}
            <div className="p-4 bg-primary/5 dark:bg-primary/10 border border-primary/20 dark:border-primary/20 rounded-lg animate-reveal-up">
                <label htmlFor="ai-search" className="block text-sm font-medium text-primary mb-2">Precisa de ajuda para encontrar o atendimento certo?</label>
                <div className="flex gap-2">
                    <input
                        type="text"
                        id="ai-search"
                        value={aiQuery}
                        onChange={(e) => setAiQuery(e.target.value)}
                        placeholder="Ex: 'Preciso de um conselho sobre minha família'"
                        className="flex-grow block w-full rounded-md border-input bg-background/50 text-foreground placeholder:text-muted-foreground shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border"
                    />
                    <button
                        onClick={handleAiSuggest}
                        disabled={isSuggesting || !aiQuery}
                        className="inline-flex items-center rounded-md border border-transparent bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isSuggesting ? 'Buscando...' : 'Sugerir'}
                    </button>
                </div>
            </div>

            {/* Categories */}
            <div className="animate-reveal-up" style={{ animationDelay: '100ms' }}>
                <h3 className="text-lg font-semibold text-foreground mb-3">Tipos de Atendimento</h3>
                <div className="flex flex-wrap gap-2">
                    {appointmentTypes.map(category => (
                        <button
                            key={category.id}
                            onClick={() => { setSelectedTypeId(category.id); setShowAllTopics(false); setSelectedTopicId(null); }}
                            className={`px-4 py-2 text-sm font-medium rounded-full transition-all transform hover:-translate-y-0.5 ${selectedTypeId === category.id && !showAllTopics
                                ? 'bg-primary text-white shadow-lg'
                                : 'bg-card text-foreground hover:bg-secondary border border-border'
                                }`}
                        >
                            {category.name}
                        </button>
                    ))}
                    <button
                        onClick={() => { setSelectedTypeId(null); setShowAllTopics(true); setSelectedTopicId(null); }}
                        className={`px-4 py-2 text-sm font-medium rounded-full transition-all transform hover:-translate-y-0.5 ${showAllTopics
                            ? 'bg-primary text-white shadow-lg'
                            : 'bg-card text-foreground hover:bg-secondary border border-border'
                            }`}
                    >
                        Todos os Assuntos
                    </button>
                </div>
            </div>

            {/* Services */}
            <div className="animate-reveal-up" style={{ animationDelay: '200ms' }}>
                <h3 className="text-lg font-semibold text-foreground mb-3">Selecione o Assunto</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredTopics.map((topic, index) => (
                        <div
                            key={topic.id}
                            onClick={() => setSelectedTopicId(topic.id)}
                            className={`p-4 border rounded-lg cursor-pointer transition-all duration-300 ${selectedTopicId === topic.id
                                ? 'border-primary ring-2 ring-offset-2 ring-offset-background ring-primary bg-primary/5 dark:bg-primary/10 scale-[1.03] shadow-lg'
                                : 'border-border bg-card hover:border-primary/50 hover:shadow-xl hover:ring-2 hover:ring-primary/20'
                                }`}
                            style={{ animation: `reveal-up 0.5s ${0.25 + index * 0.05}s ease-out forwards`, opacity: 0 }}
                        >
                            <div className="flex justify-between items-start">
                                <div>
                                    <h4 className="font-semibold text-foreground">{topic.name}</h4>
                                    <p className="text-sm text-muted-foreground">{topic.duration} min</p>
                                </div>
                                {renderPrice(topic)}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Employees */}
            {selectedTopic && (
                <div className="animate-reveal-up">
                    <h3 className="text-lg font-semibold text-foreground mb-3">Com quem você gostaria de falar?</h3>
                    <div className="flex flex-wrap gap-4">
                        {availableTeamMembers.map(member => (
                            <div
                                key={member.id}
                                onClick={() => setSelectedTeamMemberId(member.id)}
                                className={`p-4 border rounded-[0.8rem] cursor-pointer transition-all duration-300 flex items-center gap-4 w-full sm:w-auto ${selectedTeamMemberId === member.id
                                    ? 'border-primary ring-2 ring-offset-2 ring-offset-background ring-primary bg-primary/5 dark:bg-primary/10 scale-[1.03] shadow-lg'
                                    : 'border-border bg-card hover:border-primary/50 hover:shadow-xl hover:ring-2 hover:ring-primary/20'
                                    }`}
                            >
                                <img src={member.photoUrl} alt={member.name} className="w-24 h-24 rounded-[2.0rem] object-cover" />
                                <div>
                                    <h4 className="font-semibold text-foreground">{member.name}</h4>
                                    <p className="text-sm font-medium text-primary">{member.role}</p>
                                    <p className="text-sm text-muted-foreground">{member.ministryOrTitle}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Locations */}
            {selectedTeamMemberId && availableLocations.length > 0 && (
                <div className="animate-reveal-up">
                    <h3 className="text-lg font-semibold text-foreground mb-3">Escolha o Local do Atendimento</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {availableLocations.map((location) => (
                            <div
                                key={location.id}
                                onClick={() => setSelectedLocationId(location.id)}
                                className={`p-4 border rounded-lg cursor-pointer transition-all duration-300 flex items-start gap-3 ${selectedLocationId === location.id
                                    ? 'border-primary ring-2 ring-offset-2 ring-offset-background ring-primary bg-primary/5 dark:bg-primary/10 scale-[1.03] shadow-lg'
                                    : 'border-border bg-card hover:border-primary/50 hover:shadow-xl hover:ring-2 hover:ring-primary/20'
                                    }`}
                            >
                                <MapPinIcon className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-semibold text-foreground">{location.name}</h4>
                                    <p className="text-sm text-muted-foreground">{location.address}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Continue Button */}
            {selectedTopicId && selectedTeamMemberId && selectedLocationId && (
                <div className="pt-4 text-right animate-pop-in">
                    <button
                        onClick={handleContinue}
                        className="inline-flex items-center rounded-md border border-transparent bg-primary px-6 py-3 text-base font-medium text-white shadow-lg hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-transform transform hover:-translate-y-1 hover:shadow-primary/40"
                    >
                        Continuar
                    </button>
                </div>
            )}

        </div>
    );
};

export default ServiceSelector;
