import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useMaintenance } from '../../contexts/MaintenanceContext';
import { MaintenanceConfig } from '../../types/maintenance';

// Add prop for preview mode
interface MaintenanceOverlayProps {
    _previewConfig?: MaintenanceConfig;
}

const MaintenanceOverlay: React.FC<MaintenanceOverlayProps> = ({ _previewConfig }) => {
    const { config: contextConfig } = useMaintenance();
    
    // Use preview config if provided, otherwise context config
    const config = _previewConfig || contextConfig;

    // Robust Countdown
    const targetTime = useMemo(() => {
        const target = (config as any).countdown?.target;
        if (!target) return null;
        const d = new Date(target);
        return isNaN(d.getTime()) ? null : d.getTime();
    }, [(config as any).countdown?.target]);

    const [countdown, setCountdown] = useState<{ days: number; hours: number; minutes: number; seconds: number; isFinished: boolean } | null>(null);
    const timerRef = useRef<number | null>(null);

    useEffect(() => {
        const enabled = (config as any).countdown?.enabled;
        if (!enabled || !targetTime) {
            setCountdown(null);
            if (timerRef.current) {
                clearInterval(timerRef.current);
                timerRef.current = null;
            }
            return;
        }

        const tick = () => {
            const now = Date.now();
            const diff = Math.max(targetTime - now, 0);
            const days = Math.floor(diff / 86400000);
            const hours = Math.floor((diff % 86400000) / 3600000);
            const minutes = Math.floor((diff % 3600000) / 60000);
            const seconds = Math.floor((diff % 60000) / 1000);
            const isFinished = diff <= 0;
            setCountdown({ days, hours, minutes, seconds, isFinished });
        };

        tick();
        timerRef.current = window.setInterval(tick, 1000);
        return () => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
                timerRef.current = null;
            }
        };
    }, [(config as any).countdown?.enabled, targetTime]);

    // Style helpers
    const getVerticalAlign = () => {
        switch (config.verticalAlignment || 'center') {
            case 'top': return 'items-start pt-20';
            case 'bottom': return 'items-end pb-20';
            default: return 'items-center';
        }
    };

    const getTextAlign = () => {
        switch (config.titleAlign) {
            case 'left': return 'text-left';
            case 'right': return 'text-right';
            default: return 'text-center';
        }
    };

    const getMaxWidth = () => {
        switch (config.containerMaxWidth) {
            case 'sm': return 'max-w-sm';
            case 'md': return 'max-w-md';
            case 'lg': return 'max-w-lg';
            case 'xl': return 'max-w-xl';
            case '2xl': return 'max-w-2xl';
            case '3xl': return 'max-w-3xl';
            case '4xl': return 'max-w-4xl';
            case '5xl': return 'max-w-5xl';
            case '6xl': return 'max-w-6xl';
            case '7xl': return 'max-w-7xl';
            case 'full': return 'max-w-full';
            default: return 'max-w-3xl';
        }
    };

    const getLogoSize = () => {
        const size = config.logoSize || 'md';
        switch (size) {
            case 'small': return 'h-16';
            case 'large': return 'h-32';
            default: return 'h-24';
        }
    };

    // If used as a preview component, we might need to adjust positioning
    const containerClasses = _previewConfig 
        ? "relative w-full h-full overflow-y-auto" 
        : "fixed inset-0 z-[9999] overflow-hidden overflow-y-auto";

    return (
        <div
            className={containerClasses}
            style={{
                backgroundImage: config.backgroundImage ? `url(${config.backgroundImage})` : 'none',
                backgroundColor: config.backgroundColor,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
            }}
        >
            {/* Overlay Pattern */}
            {config.overlayImage && (
                <div
                    className="absolute inset-0 z-[0]"
                    style={{
                        backgroundImage: `url(${config.overlayImage})`,
                        opacity: config.overlayOpacity,
                        backgroundSize: 'repeat',
                        pointerEvents: 'none'
                    }}
                />
            )}

            {/* Main content */}
            <div className={`relative z-10 min-h-full flex ${getVerticalAlign()} w-full`} style={{ pointerEvents: 'auto' }}>
                <div className={`${getMaxWidth()} mx-auto px-4 sm:px-6 lg:px-8 w-full py-12`}>
                    <div className={`${getTextAlign()} space-y-8`}>
                        {/* Logo */}
                        {config.logoUrl && (
                            <div className={`flex ${(config.titleAlign === 'left') ? 'justify-start' : (config.titleAlign === 'right' ? 'justify-end' : 'justify-center')}`}>
                                <img
                                    src={config.logoUrl}
                                    alt="Logo"
                                    className={`${getLogoSize()} object-contain`}
                                />
                            </div>
                        )}

                        {/* Title */}
                        <h1
                            style={{
                                color: config.titleColor,
                                fontWeight: config.titleWeight === 'bold' ? 'bold' : 'normal',
                                fontSize: config.titleSize === '3xl' ? '3rem' : config.titleSize === '2xl' ? '2.25rem' : config.titleSize === 'xl' ? '1.5rem' : '1.25rem'
                            }}
                            className="mb-4 font-sans tracking-tight"
                        >
                            {config.title}
                        </h1>

                        {/* Message */}
                        {config.message && (
                            <p
                                style={{ color: config.messageColor }}
                                className="text-lg md:text-xl opacity-90 leading-relaxed whitespace-pre-wrap"
                            >
                                {config.message}
                            </p>
                        )}

                        {/* Countdown */}
                        {countdown && (config as any).countdown?.enabled && (
                            <div className={`flex ${config.titleAlign === 'left' ? 'justify-start' : config.titleAlign === 'right' ? 'justify-end' : 'justify-center'}`}>
                                <div className="inline-block bg-black/40 rounded-2xl p-6 backdrop-blur-md border border-white/10 shadow-xl">
                                    <div
                                        className={`${(config as any).countdown?.style === 'compact' ? 'flex gap-6' : 'grid grid-cols-4 gap-6'} text-center`}
                                        style={{ color: (config as any).countdown?.color || '#ffffff' }}
                                    >
                                        <div className="flex flex-col">
                                            <div className="text-4xl font-bold font-mono tracking-tighter">{countdown.days.toString().padStart(2, '0')}</div>
                                            <div className="text-xs uppercase tracking-widest mt-1" style={{ color: (config as any).countdown?.labelColor || '#ffffff', opacity: 0.6 }}>Dias</div>
                                        </div>
                                        <div className="flex flex-col">
                                            <div className="text-4xl font-bold font-mono tracking-tighter">{countdown.hours.toString().padStart(2, '0')}</div>
                                            <div className="text-xs uppercase tracking-widest mt-1" style={{ color: (config as any).countdown?.labelColor || '#ffffff', opacity: 0.6 }}>Horas</div>
                                        </div>
                                        <div className="flex flex-col">
                                            <div className="text-4xl font-bold font-mono tracking-tighter">{countdown.minutes.toString().padStart(2, '0')}</div>
                                            <div className="text-xs uppercase tracking-widest mt-1" style={{ color: (config as any).countdown?.labelColor || '#ffffff', opacity: 0.6 }}>Min</div>
                                        </div>
                                        <div className="flex flex-col">
                                            <div className="text-4xl font-bold font-mono tracking-tighter">{countdown.seconds.toString().padStart(2, '0')}</div>
                                            <div className="text-xs uppercase tracking-widest mt-1" style={{ color: (config as any).countdown?.labelColor || '#ffffff', opacity: 0.6 }}>Seg</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Buttons */}
                        <div className={`flex flex-wrap gap-4 ${config.titleAlign === 'left' ? 'justify-start' : config.titleAlign === 'right' ? 'justify-end' : 'justify-center'}`}>
                            {config.buttons?.map((button: any) => (
                                <a
                                    key={button.id}
                                    href={button.link}
                                    className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95"
                                    style={{
                                        backgroundColor: button.backgroundColor,
                                        color: button.textColor,
                                        borderRadius: button.borderRadius === 'full' ? '9999px' : '0.75rem'
                                    }}
                                >
                                    {button.text}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Custom CSS */}
            {config.customCss && (
                <style dangerouslySetInnerHTML={{ __html: config.customCss }} />
            )}
        </div>
    );
};

export default MaintenanceOverlay;
