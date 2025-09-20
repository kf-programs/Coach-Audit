import { MiniAuditDayTable } from './MiniAuditDayTable';
import { Form, Card } from 'react-bootstrap';
import { useMiniAudit } from '../contexts/MiniAuditContext';

export function MiniAuditVer2() {
    const { auditData, handleCommentUpdate } = useMiniAudit();



    return (
        <div>
            <MiniAuditDayTable tableTitle="Day 1" />
            <Card className="mb-4">
                <Card.Header>
                    <Card.Title className="mb-0">Day 1 Reflections</Card.Title>
                </Card.Header>
                <Card.Body>
                    <Form.Control
                        value={auditData.find(day => day.dayId === 'Day 1')?.comment || ''}
                        as="textarea"
                        rows={3}
                        placeholder="Enter your thoughts about Day 1..."
                        onChange={(e) => handleCommentUpdate('Day 1', e.target.value)}
                    />
                </Card.Body>
            </Card>

            <MiniAuditDayTable tableTitle="Day 2" />
            <Card className="mb-4">
                <Card.Header>
                    <Card.Title className="mb-0">Day 2 Reflections</Card.Title>
                </Card.Header>
                <Card.Body>
                    <Form.Control
                        value={auditData.find(day => day.dayId === 'Day 2')?.comment || ''}
                        as="textarea"
                        rows={3}
                        placeholder="Enter your thoughts about Day 2..."
                        onChange={(e) => handleCommentUpdate('Day 2', e.target.value)}
                    />
                </Card.Body>
            </Card>
        </div>
    );
}
