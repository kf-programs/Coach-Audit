import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Container, Nav, Navbar } from 'react-bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { MiniAuditVer2Page } from './pages/MiniAuditVer2Page'
import { HomeV2 } from './pages/HomeV2'

function App() {

  return (
    <BrowserRouter>
      <Navbar bg="light" sticky="top" className="">
        <Container>
          <Navbar.Brand className='navbar-brand' href="https://www.example.com/" target="_blank" rel="noopener noreferrer">Company Coaching</Navbar.Brand>
          <Nav>
            <Nav.Link href="https://mini-audit.example.com/" target="_blank" rel="noopener noreferrer">Mini Audit</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
      <Container fluid className="pb-3">
        <Routes>
          <Route path="/" element={<HomeV2/>} />
          <Route path="/home-v2" element={<HomeV2/>} />
          <Route path="/mini-audit-v2" element={<MiniAuditVer2Page />} />
        </Routes>
      </Container>
    </BrowserRouter>
  )
}

export default App
