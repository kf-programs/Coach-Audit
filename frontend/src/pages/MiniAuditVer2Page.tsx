import { Container, Badge } from 'react-bootstrap';
import { MiniAuditVer2 } from '../components/MiniAuditVer2';
import { MiniAuditInstructions } from '../components/MiniAuditInstructions';
import { MiniAuditSubmission } from '../components/MiniAuditSubmission';
import { MiniAuditProvider } from '../contexts/MiniAuditContext';

function MiniAuditVer2PageContent() {

    return (
        <Container fluid className="audit-container p-4">

            <h2 className="mini-audit-title mb-4">
                Mini Audit (48 hr)
            </h2>
            
            <div className="row">
                <div className="col-md-4">
                    <MiniAuditInstructions />
                </div>
                <div className="col-md-8">
                    <MiniAuditVer2 />
                </div>
            </div>

            <div className="row mt-4">
                <div className="col-md-12">
                    <MiniAuditSubmission />
                </div>
            </div>
            
            <div className="text-end">
                <Badge bg="secondary" text="muted">
                    Photo by <a href="https://unsplash.com/@jplenio?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Johannes Plenio</a> on <a href="https://unsplash.com/photos/forest-heat-by-sunbeam-RwHv7LgeC7s?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Unsplash</a>
                </Badge>
            </div>
      
        </Container>
    );
}

export function MiniAuditVer2Page() {
    return (
        <MiniAuditProvider>
            <MiniAuditVer2PageContent />
        </MiniAuditProvider>
    );
}
