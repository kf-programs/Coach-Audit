import { useState } from 'react';
import { Form, Button, Card, Alert } from 'react-bootstrap';
import { useMiniAudit } from '../contexts/MiniAuditContext';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function MiniAuditSubmission() {
    const { auditData } = useMiniAudit();
    const [email, setEmail] = useState('');
    const [agreedToTerms, setAgreedToTerms] = useState(false);
    const [emailError, setEmailError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [alert, setAlert] = useState<{ type: 'success' | 'danger'; message: string } | null>(null);

    const validateEmail = (email: string) => {
        if (!email) {
            setEmailError('Email is required');
            return false;
        }
        if (!EMAIL_REGEX.test(email)) {
            setEmailError('Please enter a valid email address');
            return false;
        }
        setEmailError('');
        return true;
    };

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newEmail = e.target.value;
        setEmail(newEmail);
        if (newEmail) {
            validateEmail(newEmail);
        } else {
            setEmailError('');
        }
    };

    const handleSubmit = async () => {
        if (!validateEmail(email) || isSubmitting) {
            return;
        }

        setIsSubmitting(true);
        setAlert(null);

        // Transform the data structure to match backend
        const transformedData = auditData.map(day => ({
            dayName: day.dayId,
            periods: {
                Morning: day.Morning,
                Midday: day.Midday,
                Afternoon: day.Afternoon,
                Evening: day.Evening,
                Night: day.Night
            },
            comment: day.comment || '' // Add comment to the transformed data
        }));

        // Log audit data before submission
        console.log('Submitting audit data:', {
            email,
            agreedToTerms,
            transformedData
        });

        try {
            const response = await fetch(`${import.meta.env.VITE_BACKEND_API_URL}/send-audit`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email,
                    agreedToTerms,
                    auditData: transformedData
                }),
            });

            const data = await response.json();
            console.log('Server response:', data);

            if (response.ok && data.success) {
                setEmail('');
                setAgreedToTerms(false);
                setAlert({
                    type: 'success',
                    message: 'Thank you for your submission!'
                });
            } else {
                console.error('Server error:', data);
                setAlert({
                    type: 'danger',
                    message: 'Failed to submit. Please try again.'
                });
            }
        } catch (error) {
            console.error('Error submitting audit:', error);
            setAlert({
                type: 'danger',
                message: 'Failed to submit. Please check your connection and try again.'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Card className="mt-4 mb-4">
            <Card.Body>
                <Card.Title>Submit Your Mini Audit</Card.Title>
                {alert && (
                    <Alert 
                        variant={alert.type} 
                        onClose={() => setAlert(null)} 
                        dismissible
                        className="mt-3 mb-3"
                    >
                        {alert.message}
                    </Alert>
                )}
                <Card.Text className="mb-4">
                    Ready to receive your Mini Audit results? Submit your email address below 
                    and I'll send you a detailed analysis of your energy, attention, and capacity patterns.
                </Card.Text>
                
                <Form>
                    <Form.Group className="mb-3">
                        <Form.Check 
                            type="checkbox"
                            id="terms-checkbox"
                            label="I would like to add my email to the mailing list"
                            checked={agreedToTerms}
                            onChange={(e) => setAgreedToTerms(e.target.checked)}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Email address</Form.Label>
                        <Form.Control
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={handleEmailChange}
                            isInvalid={!!emailError}
                            onBlur={() => email && validateEmail(email)}
                        />
                        <Form.Control.Feedback type="invalid">
                            {emailError}
                        </Form.Control.Feedback>
                        <Form.Text className="text-muted">
                            We'll never share your email with third parties.
                        </Form.Text>
                    </Form.Group>

                    <Button 
                        variant="primary" 
                        onClick={handleSubmit}
                        disabled={!email || !!emailError || isSubmitting}
                    >
                        {isSubmitting ? 'Submitting...' : 'Submit'}
                    </Button>
                </Form>
            </Card.Body>
        </Card>
    );
}
