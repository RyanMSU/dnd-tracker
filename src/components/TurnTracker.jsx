import { useState, useMemo } from "react";
import { v4 as newID } from 'uuid';
import PropTypes from "prop-types";


export default function TurnTracker(
    { fighters, setFighters, currentTurn, setCurrentTurn, round, setRound }
) {
    const [name, setName] = useState("");
    const [initiative, setInitiative] = useState("");
    const [hp, setHP] = useState("");
    const [amount, setAmount] = useState("");

    const handleAdd = (e) => {
        e.preventDefault();

        const newFighterList = fighters.concat({
            id: newID(),
            name: name,
            initiative: Number(initiative),
            hp: Number(hp)
        })
        setFighters(newFighterList);
        setName("");
        setInitiative("");
        setHP("");
    }

    const handleRemove = (id) => {
        setFighters(fighters.filter((f) => f.id !== id));
    }

    const handleChangeHP = (id, points) => {
        setFighters(fighters.map((f) =>
            //math max makes sure hp is never a negative number
            f.id === id ? { ...f, hp: Math.max(0, f.hp + points) } : f))
    }

    const sortedFighters = useMemo(() => {
        return [...fighters].sort((a, b) => b.initiative - a.initiative);
    }, [fighters]);

    const handleTurn = () => {
        const nextTurn = currentTurn + 1;
        if (nextTurn >= sortedFighters.length) {
            setCurrentTurn(0);
            setRound(round + 1);
        } else {
            setCurrentTurn(nextTurn);
        }
    }

    const handleClearBattle = () => {
        setCurrentTurn(0);
        setRound(1);
        setFighters([]);
    }


    return (



        <div>
            <h1>Tracker</h1>
            <form onSubmit={handleAdd}>
                <label htmlFor="fighter-name">Name</label>
                <input
                    id="fighter-name"
                    value={name}
                    onChange={(n) => setName(n.target.value)}
                />

                <label htmlFor="fighter-initiative">Initiative</label>
                <input
                    id="fighter-initiative"
                    type="number"
                    value={initiative}
                    onChange={(i) => setInitiative(i.target.value)}
                />
                <label htmlFor="fighter-hp">HP</label>
                <input
                    id="fighter-hp"
                    type="number"
                    value={hp}
                    onChange={(h) => setHP(h.target.value)}
                />
                <button type="submit">Join Battle</button>

            </form>


            <label htmlFor="hp-amount">Change Fighter HP </label>
            <input
                id="hp-amount"
                type="number"
                min="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />

            <h2>Round: {round} </h2>
            <button onClick={(handleTurn)} disabled={sortedFighters.length === 0}>Next Turn</button>
            <button onClick={(handleClearBattle)}>Clear Battle</button>
            <ol className="list-group list-group-numbered">
                {sortedFighters.map((f, index) => (
                    <li key={f.id}
                        className={index === currentTurn ? "list-group-item active" : "list-group-item"}
                    >
                        {f.name} (Initiative: {f.initiative}) (HP: {f.hp})
                        <button onClick={() => handleChangeHP(f.id, -Math.abs(Number(amount)))}>Damage</button>
                        <button onClick={() => handleChangeHP(f.id, Math.abs(Number(amount)))}>Heal</button>
                        <button onClick={() => handleRemove(f.id)}>Remove</button>
                    </li>
                ))}
            </ol>
        </div>
    );
}

TurnTracker.propTypes = {
    fighters: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.string.isRequired,
            name: PropTypes.string.isRequired,
            initiative: PropTypes.string.isRequired,
            hp: PropTypes.string.isRequired,
        })
    ).isRequired,
    setFighters: PropTypes.func.isRequired,
    currentTurn: PropTypes.number.isRequired,
    setCurrentTurn: PropTypes.func.isRequired,
    round: PropTypes.number.isRequired,
    setRound: PropTypes.func.isRequired,
}