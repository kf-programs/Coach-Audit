import { Card, Form, Table } from "react-bootstrap";
import { ATTENTION_OPTIONS, CAPACITY_OPTIONS, ENERGY_OPTIONS, PERIODS } from "../constants/miniAuditConstants";
import { useMiniAudit } from "../contexts/MiniAuditContext";
import type { DayPeriod, PeriodData } from "../types/miniAudit";

/**
 * Props interface for the MiniAuditDayTable component
 * @property tableTitle - The title/identifier for the day being displayed
 */
interface MiniAuditDayTableProps {
    tableTitle: string;
}

/**
 * Component that displays and manages a single day's audit data in a table format.
 * Allows users to input attention, energy, and capacity levels for different periods of the day.
 */
export function MiniAuditDayTable({ tableTitle }: MiniAuditDayTableProps) {
    const { auditData, handleDayUpdate } = useMiniAudit();
    
    /**
     * Default empty state for a period's data
     */
    const PERIOD_DATA: PeriodData = {
        attention: '',
        energy: '',
        capacity: ''
    };
    
    /**
     * Retrieves existing day data or creates a new day data object if none exists
     * Initializes all periods (Morning, Midday, etc.) with empty values
     */
    const currentDayData = auditData.find(day => day.dayId === tableTitle) || {
        dayId: tableTitle,
        Morning: { ...PERIOD_DATA },
        Midday: { ...PERIOD_DATA },
        Afternoon: { ...PERIOD_DATA },
        Evening: { ...PERIOD_DATA },
        Night: { ...PERIOD_DATA }
    };

    /**
     * Handles changes to any field in the table
     * @param period - The time period being updated (Morning, Midday, etc.)
     * @param field - The specific field being changed (attention, energy, or capacity)
     * @param value - The new value selected by the user
     */
    const handleFieldChange = (
        period: DayPeriod,
        field: keyof PeriodData,
        value: string
    ) => {
        // Create a new day data object to maintain immutability
        const updatedDayData = {
            ...currentDayData,    // Spread all existing day data
            [period]: {           // Update only the specific time period
                ...currentDayData[period],  // Keep other fields for this period
                [field]: value    // Update only the changed field with new value
            }
    };
    
    // Send the updated data to the context to persist changes
    handleDayUpdate(updatedDayData);
};

    /**
     * Determines the CSS class for cell coloring based on the selected value
     * @param value - The current value of the cell
     * @returns CSS class name for the appropriate color
     */
    const getColorClass = (value: string): string => {
        switch (value) {
            case 'Focused':
            case 'High':
                return 'audit-cell-high';
            case 'Neutral':
            case 'Medium':
                return 'audit-cell-medium';
            case 'Scattered':
            case 'Low':
                return 'audit-cell-low';
            default:
                return '';
        }
    };

    return (
        <Card key={tableTitle} className="mb-4">
            <Card.Header>
                <h3 className="mb-0">{tableTitle}</h3>
            </Card.Header>
            <Card.Body className="px-4">
                <Table responsive bordered className="audit-table">
                    <thead>
                        <tr>
                            <th>Time Period</th>
                            <th>Attention</th>
                            <th>Energy</th>
                            <th>Capacity</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* Map through each time period (Morning, Midday, etc.) to create table rows
                            Each row contains dropdowns for attention, energy, and capacity levels */}
                        {PERIODS.map(period => (
                            <tr key={period}>
                                <td className="align-middle">
                                    <strong>{period}</strong>
                                </td>
                                <td key={`${period}-attention`} className={`p-0 ${getColorClass(currentDayData[period].attention)}`}>
                                    <Form.Select
                                        value={currentDayData[period].attention}
                                        onChange={(e) => handleFieldChange(period, 'attention', e.target.value)}
                                        className={"border-0"}
                                    >
                                        <option value="">Select...</option>
                                        {ATTENTION_OPTIONS.map(opt => (
                                            <option key={opt} value={opt}>
                                                {opt}
                                            </option>
                                        ))}
                                    </Form.Select>
                                </td>
                                <td key={`${period}-energy`} className={`p-0 ${getColorClass(currentDayData[period].energy)}`}>
                                    <Form.Select
                                        value={currentDayData[period].energy}
                                        onChange={(e) => handleFieldChange(period, 'energy', e.target.value)}
                                        className={"border-0"}
                                    >
                                        <option value="">Select...</option>
                                        {ENERGY_OPTIONS.map(opt => (
                                            <option key={opt} value={opt}>
                                                {opt}
                                            </option>
                                        ))}
                                    </Form.Select>
                                </td>
                                <td key={`${period}-capacity`} className={`p-0 ${getColorClass(currentDayData[period].capacity)}`}>
                                    <Form.Select
                                        value={currentDayData[period].capacity}
                                        onChange={(e) => handleFieldChange(period, 'capacity', e.target.value)}
                                        className={"border-0"}
                                    >
                                        <option value="">Select...</option>
                                        {CAPACITY_OPTIONS.map(opt => (
                                            <option key={opt} value={opt}>
                                                {opt}
                                            </option>
                                        ))}
                                    </Form.Select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </Card.Body>
        </Card>
    )

}