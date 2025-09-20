import { useState, useEffect } from 'react';
import { Alert } from 'react-bootstrap';

export function StorageConsent() {
    const [showConsent, setShowConsent] = useState(false);

    useEffect(() => {
        const hasConsented = localStorage.getItem('storageConsent');
        if (!hasConsented) {
            setShowConsent(true);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('storageConsent', 'true');
        setShowConsent(false);
    };

    if (!showConsent) return null;

    return (
        <Alert variant="info" className="mb-3" dismissible onClose={handleAccept}>
            <Alert.Heading>Data Storage Notice</Alert.Heading>
            <p>
                This app saves your audit data locally on your device to remember your entries.
                No data is sent to any server.
            </p>
            <div className="d-flex justify-content-end">
                <Alert.Link onClick={handleAccept}>Got it!</Alert.Link>
            </div>
        </Alert>
    );
}
