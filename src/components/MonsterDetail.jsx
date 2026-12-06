import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Alert } from "react-bootstrap";
import { v4 as newID } from 'uuid';
import PropTypes from "prop-types";



export default function MonsterDetail({ onJoinFight }) {
    const { id } = useParams();
    const [error, setError] = useState(null); // did something wrong
    const [isLoaded, setIsLoaded] = useState(false); //data has arrive
    const [monster, setMonster] = useState(null);
    const [joined, setJoinedBattle] = useState(false);

    useEffect(() => {
        fetch(`https://www.dnd5eapi.co/api/2014/monsters/${id}`)
            //checks validity of response
            .then((res) => {
                if (!res.ok) throw new Error(`Request failed (${res.status})`);
                return res.json();
            })
            .then(
                //success
                (result) => {
                    setIsLoaded(true);
                    setMonster(result);
                },
                //handels error
                (error) => {
                    setIsLoaded(true);
                    setError(error);
                }
            );
    }, [id]);

    const handleJoinFight = () => {
        const dex_modifier = Math.floor((monster.dexterity - 10) / 2);
        const d20_roll = Math.floor(Math.random() * 20) + 1;

        onJoinFight({
            id: newID(),
            name: monster.name,
            initiative: dex_modifier + d20_roll,
            hp: monster.hit_points
        });
        setJoinedBattle(true);
    }


    if (error) {
        return <div role="alert">Error: {error.message}</div>;
    } else if (!isLoaded) {
        return <div>Loading...</div>;
    } else {
        return (
            <div>
                <Link to="/">&larr; Back to monsters</Link>
                <h1 className="mt-2">{monster.name}</h1>
                <p>
                    {monster.size} {monster.type}, {monster.alignment}
                </p>

                <ul className="list-unstyled">
                    <li><strong>Armor Class:</strong> {monster.armor_class[0].value}</li>
                    <li><strong>Hit Points:</strong> {monster.hit_points} ({monster.hit_dice})</li>
                    <li><strong>Challenge Rating:</strong> {monster.challenge_rating}</li>
                </ul>

                <h2>Ability Scores</h2>
                <ul className="list-inline">
                    <li className="list-inline-item">STR {monster.strength}</li>
                    <li className="list-inline-item">DEX {monster.dexterity}</li>
                    <li className="list-inline-item">CON {monster.constitution}</li>
                    <li className="list-inline-item">INT {monster.intelligence}</li>
                    <li className="list-inline-item">WIS {monster.wisdom}</li>
                    <li className="list-inline-item">CHA {monster.charisma}</li>
                </ul>

                {monster.actions && monster.actions.length > 0 && (
                    <>
                        <h2>Actions</h2>
                        {monster.actions.map((action) => (
                            <p key={action.name}>
                                <strong>{action.name}.</strong> {action.desc}
                            </p>
                        ))}
                    </>
                )}
                {joined && <Alert>{monster.name} joined the fight!</Alert>}

                <button onClick={handleJoinFight} className="btn btn-join w-25">Join Fight</button>
            </div>
        );
    }
}

MonsterDetail.propTypes = {
    onJoinFight: PropTypes.func.isRequired,
};
