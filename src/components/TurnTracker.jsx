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
            <h3>Add Fighter</h3>

            <form onSubmit={handleAdd} className="row g-3 mb-3">
                <div className="col-12 col-md-4">
                    <label htmlFor="fighter-name">Name</label>
                    <input
                        id="fighter-name"
                        required
                        className="form-control"
                        value={name}
                        onChange={(n) => setName(n.target.value)}
                    />
                </div>

                <div className="col-6 col-md-3">
                    <label htmlFor="fighter-initiative">Initiative</label>
                    <input
                        id="fighter-initiative"
                        required
                        className="form-control"
                        type="number"
                        value={initiative}
                        onChange={(i) => setInitiative(i.target.value)}
                    />
                </div>

                <div className="col-6 col-md-3">
                    <label htmlFor="fighter-hp">HP</label>
                    <input
                        id="fighter-hp"
                        required
                        className="form-control"
                        type="number"
                        value={hp}
                        onChange={(h) => setHP(h.target.value)}
                    />
                </div>
                <button type="submit" className="btn btn-join w-100">Join Battle</button>

            </form>


            <h2>Round: {round} </h2>
            <button
                onClick={(handleTurn)} disabled={sortedFighters.length === 0}
                className="btn btn-join w-25 me-2">
                Next Turn
            </button>
            <button
                onClick={(handleClearBattle)}
                className="btn btn-join w-25">
                Clear Battle
            </button>
            <div className="d-inline-flex align-items-center gap-2 ms-3">
                <label htmlFor="hp-amount">Update Health </label>
                <input
                    className="form-control"
                    style={{ width: "6rem" }}

                    id="hp-amount"
                    type="number"
                    min="0"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                />
            </div>


            <ol className="list-group list-group-numbered">
                {sortedFighters.map((f, index) => (
                    <li key={f.id}
                        className={index === currentTurn
                            ? "list-group-item list-group-item-warning d-flex justify-content-between align-items-center"
                            : "list-group-item d-flex justify-content-between align-items-center"}
                    >
                        {f.name} (Initiative: {f.initiative})
                        <div>
                            <span className="badge text-bg-primary rounded-pill me-2">HP: {f.hp}</span>
                            <button
                                onClick={() => handleChangeHP(f.id, -Math.abs(Number(amount)))}
                                className="btn btn-sm btn-danger me-1">
                                Damage
                            </button>
                            <button
                                onClick={() => handleChangeHP(f.id, Math.abs(Number(amount)))}
                                className="btn btn-sm btn-success me-1"
                            >
                                Heal
                            </button>
                            <button
                                onClick={() => handleRemove(f.id)}
                                className="btn btn-sm btn-secondary"
                            >
                                Remove
                            </button>

                        </div>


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
            initiative: PropTypes.number.isRequired,
            hp: PropTypes.number.isRequired,
        })
    ).isRequired,
    setFighters: PropTypes.func.isRequired,
    currentTurn: PropTypes.number.isRequired,
    setCurrentTurn: PropTypes.func.isRequired,
    round: PropTypes.number.isRequired,
    setRound: PropTypes.func.isRequired,
}