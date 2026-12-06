export default function About() {
    return (
        <div>
            <h1>About this Project</h1>
            <p className="lead">
                <strong>Developer:</strong> Ryan Harter <br />
                <strong>Project:</strong> D&D Combat Tracker <br />
                <strong>Date:</strong> 12/06/2026
            </p>

            <h2>Purpose</h2>
            <p>The purpose of the website is to function as a tool for tracking combat in Dungeons & Dragons!
                The goal is to use the dnd api to access monster data and allow users to add monsters to a combat tracker.
                Combats are saved when leaving the website, so users can come back and continue their combat session.</p>

            <h2>Functions</h2>
            <ul>
                <li> Filter monster list in alphabetical and reverse order</li>
                <li> Click name to view details</li>
                <li> Click Join Fight button to add monster</li>
                <li> Use navigation to move between pages</li>
                <li> Add custom fighters to the combat tracker</li>
                <li> Heal or Damage fighters</li>
                <li> Remove fighters from the combat tracker</li>
                <li> Track rounds and turns</li>
                <li> Save combat tracker state to local storage</li>
            </ul>
            <h2>Credits</h2>
            <p className="lead">The following websites were used in the development of this project:</p>
            <p>The D&D public api used is <a href="https://www.dnd5eapi.co/">D&D 5e API</a></p>

            <ul>
                <li><a href="https://reactjs.org/">React.dev</a></li>
                <li><a href="https://getbootstrap.com/">Bootstrap</a></li>
                <li><a href="https://www.w3schools.com/react/react_router.asp"
                    target="_blank" rel="noreferrer">W3Schools: React Router</a>
                </li>
                <li><a href="https://tillitsdone.com/th/blogs/react-bootstrap-router-navigation/"
                    target="_blank" rel="noreferrer">React Bootstrap + React Router Navigation Guide</a>
                </li>
                <li><a href="https://www.freecodecamp.org/news/search-and-filter-component-in-reactjs"
                    target="_blank" rel="noreferrer">freeCodeCamp: Search and Filter Component</a>
                </li>
                <li><a href="https://www.robinwieruch.de/react-add-item-to-list/"
                    target="_blank" rel="noreferrer">Robin Wieruch: Add an item to a list</a>
                </li>
                <li><a href="https://dev.to/muratcanyuksel/wrapping-arrays-in-reactjs-3ipi"
                    target="_blank" rel="noreferrer">Wrapping Arrays in ReactJS</a>
                </li>
                <li><a href="https://blog.devgenius.io/creating-your-first-custom-react-hook-6a812ab031fd"
                    target="_blank" rel="noreferrer">Creating your first custom React hook</a>
                </li>
                <li><a href="https://hyring.com/learn/react/usememo"
                    target="_blank" rel="noreferrer">Hyring: React useMemo</a>
                </li>
                <li><a href="https://dev.to/ramonak/react-how-to-dynamically-sort-an-array-of-objects-using-the-dropdown-with-react-hooks-195p"
                    target="_blank" rel="noreferrer">Sort an array of objects using the dropdown</a>
                </li>
                <li><a href="https://getbootstrap.com/docs/5.3/components/list-group/"
                    target="_blank" rel="noreferrer">Bootstrap 5.3: List group</a>
                </li>
                <li><a href="https://www.w3schools.com/css/css3_gradients_radial.asp"
                    target="_blank" rel="noreferrer">W3Schools: CSS Radial Gradients</a>
                </li>
            </ul>





        </div>
    )
}
