import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { DayData } from '../types/miniAudit';

/**
 * Interface defining the shape of data and functions available through the context
 * @property auditData - Array of day data objects containing audit information
 * @property handleDayUpdate - Function to update or add new day data
 */
interface MiniAuditContextType {
    auditData: DayData[];
    handleDayUpdate: (newDayData: DayData) => void;
    handleCommentUpdate: (dayId: string, comment: string) => void;
}

/**
 * Context for managing the mini audit state across components
 * Initialized as undefined and properly typed with MiniAuditContextType
 */
const MiniAuditContext = createContext<MiniAuditContextType | undefined>(undefined);

// Storage key for localStorage
const STORAGE_KEY = 'qrMiniAuditData';

/**
 * Provider component that wraps the app (or part of it) to provide audit data management
 * @param children - Child components that will have access to the context
 */
export function MiniAuditProvider({ children }: { children: ReactNode }) {
    // Initialize state with data from localStorage if available
    const [auditData, setAuditData] = useState<DayData[]>(() => {
        const savedData = localStorage.getItem(STORAGE_KEY);
        return savedData ? JSON.parse(savedData) : [];
    });

    // Save to localStorage whenever auditData changes
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(auditData));
    }, [auditData]);

    /**
     * Updates existing day data or adds new day data to the audit
     * @param newDayData - The day data object to be updated or added
     */
    const handleDayUpdate = (newDayData: DayData) => {
        setAuditData(prev => {
            // Find if day already exists in the audit data
            const index = prev.findIndex(day => day.dayId === newDayData.dayId);
            if (index !== -1) {
                // If day exists, update it while preserving other days
                const updatedDays = [...prev];
                updatedDays[index] = newDayData;
                return updatedDays;
            }
            // If day doesn't exist, add it to the array
            return [...prev, newDayData];
        });
    };

    /**
     * Updates the comment for a specific day
     * @param dayId - The ID of the day to update
     * @param comment - The new comment for the day
     */
    const handleCommentUpdate = (dayId: string, comment: string) => {
        setAuditData(prev => {
            const index = prev.findIndex(day => day.dayId === dayId);
            if (index !== -1) {
                const updatedDays = [...prev];
                updatedDays[index] = { ...updatedDays[index], comment };
                return updatedDays;
            }
            return prev;
        });
    };

    // Provide the audit data and update functions to children
    return (
        <MiniAuditContext.Provider value={{
            auditData,
            handleDayUpdate,
            handleCommentUpdate,
        }}>
            {children}
        </MiniAuditContext.Provider>
    );
}

/**
 * Custom hook to access the mini audit context
 * @throws Error if used outside of MiniAuditProvider
 * @returns The mini audit context value
 */
export function useMiniAudit() {
    const ctx = useContext(MiniAuditContext);
    if (!ctx) throw new Error('useMiniAudit must be used within MiniAuditProvider');
    return ctx;
}
