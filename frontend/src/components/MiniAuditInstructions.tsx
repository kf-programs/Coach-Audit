import { Card, Accordion } from 'react-bootstrap';
import type { DayPeriod } from '../types/miniAudit';
import { PERIODS } from '../constants/miniAuditConstants';
import { StorageConsent } from './StorageConsent';

const getTimeBlockDescription = (period: DayPeriod): string => {
    const descriptions = {
        'Morning': 'From waking until mid-morning (roughly 6 a.m. to 10 a.m.)',
        'Midday': 'Late morning through early afternoon (around 10 a.m. to 1 p.m.)',
        'Afternoon': 'Early to late afternoon (approximately 1 p.m. to 5 p.m.)',
        'Evening': 'From late afternoon to early night (5 p.m. to 9 p.m.)',
        'Night': 'Late evening to bedtime (after 9 p.m.)'
    };
    return descriptions[period];
};

export function MiniAuditInstructions() {
    return (
        <div className="instructions-panel">
            <Card className="mx-2">
                <Card.Body>
                    <h4>Instructions</h4>
                    <Accordion defaultActiveKey="0">

                        <Accordion.Item eventKey="0">
                            <Accordion.Header>Time Block Definitions</Accordion.Header>
                            <Accordion.Body>
                                <p>To help you tune in more precisely to how your attention, energy, and capacity shift across the day, we've broken each day into five time blocks:</p>
                                <ul className="list-unstyled">
                                    {PERIODS.map(period => (
                                        <li key={period} className="mb-3">
                                            <strong>{period}:</strong> {getTimeBlockDescription(period)}
                                        </li>
                                    ))}
                                </ul>
                                <p>Use your best judgment. These are flexible windows meant to track your natural rhythms, not rigid schedules.</p>
                            </Accordion.Body>
                        </Accordion.Item>

                        <Accordion.Item eventKey="1">
                            <Accordion.Header>What You're Tracking</Accordion.Header>
                            <Accordion.Body>
                                <p>Each time block invites you to check in on three key areas:</p>
                                <h6>Attention</h6>
                                <p>How focused or distracted were you? Could you stay on task, or were you scattered and pulled in multiple directions?</p>
                                <h6>Energy</h6>
                                <p>How much physical, mental and emotional fuel did you feel you had? This is about your internal drive and vitality in that moment.</p>
                                <h6>Capacity</h6>
                                <p>How much could you actually take on, given everything else happening around you? This includes emotional bandwidth, demands from others, and real-life constraints.</p>
                                <div className="alert alert-info">
                                    <strong>The difference between energy and capacity:</strong>
                                    <p className="mb-0">You might feel energized (high energy), but if you're overwhelmed by responsibilities or stress (low capacity), you're still running at a deficit. This audit helps you see where those mismatches occur.</p>
                                </div>
                            </Accordion.Body>
                        </Accordion.Item>

                        <Accordion.Item eventKey="2">
                            <Accordion.Header>How to Fill It Out</Accordion.Header>
                            <Accordion.Body>
                                <p>Use the dropdown menus in each category to select the option that best reflects your experience during that time block.</p>
                                <p>You don't need to overthink it: just get honest with yourself.</p>
                            </Accordion.Body>
                        </Accordion.Item>

                        <Accordion.Item eventKey="4">
                            <Accordion.Header>Next Steps</Accordion.Header>
                            <Accordion.Body>
                                <h6>Want to Save or Go Deeper?</h6>
                                <p>Once you complete your 48-hour check-in: Submit your answers to hello@McCoacherson.com and I'll get you started with some personalized recommendations, and an actionable 7 day email drip course.</p>

                                <h6>Ready for Round Two?</h6>
                                <p>Now that you've completed your first 48-hour check-in, you've got something powerful: awareness. Why not track another 48 hours with this new lens?</p>
                                
                                <div className="alert alert-success">
                                    <p className="mb-0">Want to compare your results side by side? Download your data or book a call to review your patterns.</p>
                                </div>
                                
                                <p className="text-muted mt-3">This mini audit is just the beginning. It's a reflection. Data not drama.</p>
                            </Accordion.Body>
                        </Accordion.Item>
                    </Accordion>
                </Card.Body>
            </Card>
            <StorageConsent />
        </div>
    )
}