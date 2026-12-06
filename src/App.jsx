import { Routes, Route, Link, Outlet } from "react-router-dom";
import { Container, Navbar, Nav } from "react-bootstrap";
import MonsterList from "./components/MonsterList.jsx";
import MonsterDetail from "./components/MonsterDetail.jsx";
import TurnTracker from "./components/TurnTracker.jsx";
import useLocalStorage from "./hooks/useLocalStorage.js";
import { useState } from "react";

function Layout() {
  return (
    <>
      <Navbar bg="dark" variant="dark">
        <Container>
          <Nav>
            <Nav.Link as={Link} to="/">Monsters</Nav.Link>
            <Nav.Link as={Link} to="/turntracker">Turn Tracker</Nav.Link>
            <Nav.Link as={Link} to="/about">About</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
      <Container className="mt-3">
        <Outlet />
      </Container>
    </>
  );
}


const About = () => <h1>About</h1>;
const NotFound = () => <h1>404: Page not found</h1>;

export default function App() {
  const [fighters, setFighters] = useLocalStorage("fighters", []);
  const [currentTurn, setCurrentTurn] = useLocalStorage("currentTurn", 0);
  const [round, setRound] = useLocalStorage("round", 1);
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<MonsterList />} />
        <Route path="monster/:id" element={
          <MonsterDetail
            onJoinFight={(monster) => setFighters([...fighters, monster])} />} />
        <Route path="turntracker" element={
          <TurnTracker
            fighters={fighters}
            setFighters={setFighters}
            currentTurn={currentTurn}
            setCurrentTurn={setCurrentTurn}
            round={round}
            setRound={setRound}
          />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}