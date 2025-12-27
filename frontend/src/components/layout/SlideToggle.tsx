import React from 'react';
import { cn } from '@/lib/utils';

interface SlideToggleProps {
  isActive: boolean;
  onToggle: () => void;
  className?: string;
}

export function SlideToggle({ isActive, onToggle, className }: SlideToggleProps) {
  return (
    <>
      <style>
        {`
          .toggle-switch {
            position: relative; 
            /* height/width controlled by container or kept fixed as requested */
            height: 2rem;
            width: 4.8rem;
            border-radius: 0.6rem;
            background: #000;
            box-shadow: inset 0 -8px 8px 0.3rem #0004, inset 0 0 1px 0.3rem #ddd,
                        inset 0 -2px 1px 0.3rem #fff, inset 0 1px 2px 0.3rem #0006,
                        inset 0 0 1px 0.8rem #aaa;
            cursor: pointer;
            transition: all 0.4s ease-in-out;
            flex-shrink: 0;
          }

          .toggle-switch::before {
            content: "";
            display: block;
            position: absolute;
            left: 0;
            right: 0;
            top: 0;
            bottom: 0;
            margin: auto;
            width: 3.4rem;
            height: 0.68rem;
            border-radius: 0.2rem;
            background: #000;
            transition: all 0.4s ease-in-out;
          }

          .toggle-switch .handle {
            position: absolute;
            top: 0;
            bottom: 0.04rem;
            margin: auto;
            left: 0.68rem;
            width: 40%;
            height: 30%;
            background: #aaa;
            border-radius: 0.2rem;
            box-shadow: inset 0 1px 4px 0 #fff, inset 0 -1px 1px 0 #000a,
                        0 0 1px 1px #0003, 1px 3px 6px 1px #000a;
            transition: all 0.4s ease-in-out;
          }

          .toggle-switch.active .handle {
            transform: translateX(1.58rem);
          }

          .toggle-switch:not(.active):hover .handle {
            transform: translateX(0.2rem);
          }

          .toggle-switch.active::before {
            background: #fffc;
            box-shadow: 0 0 0.3rem 0.2rem #fff7;
          }

          .toggle-switch.active .handle {
            box-shadow: inset 0 1px 12px 0 #fff, inset 0 -1px 1px 0 #fffa,
                        0 0 2px 1px #4443, 1px 3px 6px 1px #0004;
          }
        `}
      </style>
      <div
        className={cn("toggle-switch", isActive && "active", className)}
        onClick={onToggle}
      >
        <div className="handle"></div>
      </div>
    </>
  );
}
