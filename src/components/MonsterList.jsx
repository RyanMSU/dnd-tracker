import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function MonsterList() {
    const [error, setError] = useState(null); // did something wrong
    const [isLoaded, setIsLoaded] = useState(false); //data has arrive
    const [monsters, setMonsters] = useState([]); //empty list of monsters
    const [search, setSearch] = useState(""); //checks what users have typed in search bar
    const [sortType, setSortType] = useState('A-Z');

    useEffect(() => {
        fetch("https://www.dnd5eapi.co/api/2014/monsters")
            //checks validity of response
            .then((res) => {
                if (!res.ok) throw new Error(`Request failed (${res.status})`);
                return res.json();
            })
            .then(
                //success
                (result) => {
                    setIsLoaded(true);
                    setMonsters(result.results);
                },
                //handels error
                (error) => {
                    setIsLoaded(true);
                    setError(error);
                }
            );
    }, []);

    //compares list of monsters with search bar. Only keeps what matches
    const filtered = monsters.filter((m) =>
        m.name.toLowerCase().includes(search.toLowerCase())
    );
    const sorted = [...filtered].sort((a, b) =>
        sortType === "A-Z"
            ? a.name.localeCompare(b.name)
            : b.name.localeCompare(a.name)
    );



    //COME BACK
    if (error) {
        return <div role="alert">Error: {error.message}</div>;
    } else if (!isLoaded) {
        return <div>Loading...</div>;
    } else {
        return (
            <div>
                <h1>Monster Catalog</h1>
                <label htmlFor="search" className="form-label">Search by name</label>
                <input
                    id="search"
                    className="form-control mb-3"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <label htmlFor="sort-type" className="form-label">Sort by name</label>
                <select
                    id="sort-type"
                    className="form-select mb-3"
                    value={sortType}
                    onChange={(e) => setSortType(e.target.value)}>
                    <option value="A-Z">A-Z</option>
                    <option value="Z-A">Z-A</option>
                </select>
                {filtered.length === 0 ? (
                    <p>No monsters found.</p>
                ) : (
                    <ul className="list-group">
                        {sorted.map((m) => (
                            <li key={m.index} className="list-group-item">
                                <Link to={`/monster/${m.index}`}>{m.name}</Link>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        );
    }


}