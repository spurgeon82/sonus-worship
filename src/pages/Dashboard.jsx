import { FaDrum, FaMusic, FaCog, FaList } from "react-icons/fa";

export default function Dashboard() {
    return (
        <div className="page">

            <div className="title">
                🥁 Lighthouse Worship
            </div>

            <div className="subtitle">
                Drummer Console
            </div>

            <div className="card">

                <h2>Today's Service</h2>

                <p>Sunday Worship</p>

                <p>09:00 AM</p>

            </div>

            <div className="grid">

                <button className="button">
                    <FaDrum />
                    <br />
                    Metronome
                </button>

                <button className="button">
                    <FaMusic />
                    <br />
                    Songs
                </button>

                <button className="button">
                    <FaList />
                    <br />
                    Setlists
                </button>

                <button className="button">
                    <FaCog />
                    <br />
                    Settings
                </button>

            </div>

        </div>
    );
}