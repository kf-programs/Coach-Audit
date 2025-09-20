import { Badge, Button, Card, Col, Row } from "react-bootstrap";
import '../styles/HomeV2.css';
import { useNavigate } from "react-router-dom";

export function HomeV2() {
    const navigate = useNavigate();
    
    return (
        <>
        <div className="home-header">
            <Row>
                <Col md={8}>
                    <h1 className="pb-1">Welcome, <br></br>This is your first step into reclaiming your energy!</h1>
                </Col>
                <Col>
                    <div className="d-flex flex-column justify-content-end align-items-end h-100 px-2 pb-3">
                        <Button 
                            variant="primary" 
                            size="lg"
                            onClick={() => navigate('/mini-audit-v2')}
                        >
                            Start your 48 hr Mini Audit
                        </Button>
                    </div>
                
                </Col>
            </Row>
        </div>
        <div className="homeV2-container">
            <Row className="my-5">
                <Col md={5} className="home-v2-left-flag">
                    <p>
                        You're not just tracking time, you're reclaiming your life from overwhelm, distraction, 
                        and misalignment.
                    </p>
                </Col>
            </Row>
            <Row>
                <Col></Col>
                <Col md={5} className="home-v2-right-flag">
                    <p>
                        The 48-Hour Mini Audit helps you get honest about how you're spending your time, energy, 
                        attention, and how that contributes to your capacity - so you can start using them on 
                        what actually matters.
                    </p>
                </Col>
            </Row>
            <Row className="my-5 mx-2">
                    <Col sm={12} md={6} lg={4}>
                        <Card className="home-v2-card">
                            <Card.Header>
                                <h3 className="mb-0">How to Use It</h3>
                            </Card.Header>
                            <Card.Body>
                                <p>
                                    Start where you are. <br></br>
                                    Track your time, energy, attention, and capacity over the next 48 hours. <br></br>
                                    Pick a couple of days that reflect your usual rhythm - ideally workdays, or whatever days represent your current reality. This will give you the most useful snapshot to work with.
                                </p>
                                <p>
                                    A few days of honest tracking can reveal more than you expect.
                                </p>
                                <p>
                                    Check in with this Audit a few times throughout the day. <br></br>
                                    Use it like a journal. <br></br>
                                    Notice what's happening on its own, without forcing anything.
                                </p>
                                <p>
                                    Add notes about what pulls you off track, and what's asking to be reclaimed. <br></br>
                                    No need to fix or change anything. <br></br>
                                    This is about collecting data, not drama.
                                </p>
                                <p>
                                    Just bringing awareness to your patterns may start to shift them. <br></br>
                                    But that's not the goal (yet).
                                </p>
                                <p>
                                    Awareness is.
                                </p>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col sm={12} md={6} lg={4}>
                        <Card className="home-v2-card">
                            <Card.Header>
                                <h3 className="mb-0">What You'll Track</h3>
                            </Card.Header>
                            <Card.Body>
                                <p><strong>Attention - </strong>Were you focused or scattered? Present or distracted?</p>
                                <p><strong>Energy - </strong>How much physical, mental, and emotional fuel did you have?</p>
                                <p><strong>Capacity - </strong>What could you realistically take on, given your circumstances, stress, and responsibilities?</p>
                                <p>
                                    You might feel energized but still have low capacity. This tool helps you spot the mismatch.
                                </p>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col sm={12} md={6} lg={4}>
                        <Card className="home-v2-card">
                            <Card.Header>
                                <h3 className="mb-0">What happens next</h3>
                            </Card.Header>
                            <Card.Body>
                                <div className="text-start">
                                    <p>
                                        Your inputs are saved automatically. <br></br>
                                        Come back anytime - your data will still be here as long as you don't clear the cache or use an incognito window.</p>
                                    <h5>Want personalized insights?</h5>
                                    <span>Provide your email and I'll send you:</span>
                                    <ul>
                                        <li>A custom analysis of your responses</li>
                                        <li>A 7-day email series to help you take action</li>
                                        <li>Invitations to live sessions and deeper tools (if you want them)</li>
                                    </ul>
                                    <p>
                                        This isn't just about managing time. <br></br>
                                        Time blocking helps, but it's not the full picture.
                                    </p>
                                    <p>
                                        Your energy, attention, and capacity shape how you experience each hour.
                                    </p>
                                    <p>
                                        That's where real change begins.
                                    </p>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
            </Row>
            <Row className="mb-3 mx-2">
                <Col md={{ span: 8, offset: 2 }} className="text-center">
                    <Card bg="primary" text="white" className="shadow-lg signature-card">
                        <Card.Header>
                            <h3 className="mb-0">Curious what all this means for you?</h3>
                        </Card.Header>
                        <Card.Body className="px-5 mx-5">
                            <Button size="lg" className="mb-2" variant="success" href="https://calendly.com/example/call-45min" target="_blank" rel="noopener noreferrer">
                            Schedule Your Energy Audit Clarity Call →
                            </Button>
                            <p>It's a no-pressure space to reflect, make sense of your results, and explore what realignment could look like for you.</p>
                            <p className="my-4">
                                <hr />
                                Thanks,<br />
                                <strong>Coach McCoacherson</strong><br />
                                Leadership & Coaching<br />
                                Ascend | Thrive | Reclaim
                            </p>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
            <Row className="justify-content-end mt-5">
                <Col>
                    <div className="d-flex flex-column align-items-end">
                        <Badge bg="secondary" text="muted">
                            Photo by <a href="https://unsplash.com/@v2osk?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash" target="_blank" rel="noopener noreferrer">v2osk</a> on <a href="https://unsplash.com/photos/foggy-mountain-summit-1Z2niiBPg5A?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash" target="_blank" rel="noopener noreferrer">Unsplash</a>
                        </Badge>
                    </div>
                </Col>
            </Row>
        </div>
        </>
    )
}