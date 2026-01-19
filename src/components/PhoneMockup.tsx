import React from "react";
import { LockIcon } from "./icons/LockIcon";

export const PhoneMockup: React.FC = () => {
  return (
    <div className="relative animate-float">
      {/* Phone frame */}
      <div className="relative mx-auto w-[280px] h-[560px] bg-foreground rounded-[3rem] p-3 shadow-2xl">
        {/* Screen */}
        <div className="relative w-full h-full bg-background rounded-[2.5rem] overflow-hidden">
          {/* Status bar */}
          <div className="absolute top-0 left-0 right-0 h-8 bg-primary/5 flex items-center justify-center">
            <div className="w-20 h-5 bg-foreground rounded-full" />
          </div>
          
          {/* Chat header */}
          <div className="mt-8 p-4 bg-primary flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-foreground/20" />
            <div className="flex-1">
              <div className="h-3 w-24 bg-primary-foreground/80 rounded" />
              <div className="h-2 w-16 bg-primary-foreground/50 rounded mt-1.5" />
            </div>
          </div>
          
          {/* Chat messages */}
          <div className="p-4 space-y-3">
            {/* Received message */}
            <div className="flex justify-start">
              <div className="bg-muted rounded-2xl rounded-tl-sm px-4 py-2.5 max-w-[75%]">
                <div className="h-2.5 w-32 bg-foreground/20 rounded" />
                <div className="h-2.5 w-20 bg-foreground/20 rounded mt-1.5" />
              </div>
            </div>
            
            {/* Sent message */}
            <div className="flex justify-end">
              <div className="bg-accent rounded-2xl rounded-tr-sm px-4 py-2.5 max-w-[75%]">
                <div className="h-2.5 w-28 bg-accent-foreground/30 rounded" />
              </div>
            </div>
            
            {/* Received message */}
            <div className="flex justify-start">
              <div className="bg-muted rounded-2xl rounded-tl-sm px-4 py-2.5 max-w-[75%]">
                <div className="h-2.5 w-36 bg-foreground/20 rounded" />
              </div>
            </div>
            
            {/* Sent message */}
            <div className="flex justify-end">
              <div className="bg-accent rounded-2xl rounded-tr-sm px-4 py-2.5 max-w-[75%]">
                <div className="h-2.5 w-24 bg-accent-foreground/30 rounded" />
                <div className="h-2.5 w-32 bg-accent-foreground/30 rounded mt-1.5" />
              </div>
            </div>
          </div>
          
          {/* Encryption badge */}
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-1.5 text-muted-foreground text-xs">
            <LockIcon className="w-3 h-3" />
            <span>End-to-end encrypted</span>
          </div>
          
          {/* Input bar */}
          <div className="absolute bottom-4 left-4 right-4 flex gap-2">
            <div className="flex-1 h-10 bg-muted rounded-full px-4 flex items-center">
              <div className="h-2 w-24 bg-foreground/20 rounded" />
            </div>
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute -top-8 -right-8 w-24 h-24 bg-primary/10 rounded-full blur-2xl animate-pulse-soft" />
      <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-secondary/10 rounded-full blur-2xl animate-pulse-soft" />
    </div>
  );
};
