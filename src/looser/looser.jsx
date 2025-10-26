//https://docs.google.com/spreadsheets/d/1B5rM278CRRyfewkCHwd9cwZtliDwRCqTko31aFzPguE/edit?gid=0#gid=0
import axios from "axios"
import './looser.css'
import Topper from"../topper/topper"
import { useEffect, useState } from "react";
function Looser() {
    const [driver, setdriver] = useState([]);
    const [loder, setloder] = useState(true);
    const [error, seterror] = useState(null);
    const topdriver = driver[0];
    const API_URL = "https://sheetdb.io/api/v1/2n2hx5p91a9c2";
    useEffect(() => {
        const fetch_data = async () => {
            try {
                setloder(true);
                const response = await axios.get(API_URL);
                const dirverdata = response.data.map((vis) => ({
                    name: vis.Driver || vis.driver||"",
                    points: parseInt(vis.Points ||vis.points || 0),
                })).sort((a, b) => b.points - a.points).map((d, index) => ({
                    ...d, position: index + 1, id: index + 1,
                }));
                setdriver(dirverdata);
                seterror(null)

            }
            catch (error) {
                seterror("An error occur while fetching the data 😥")
                console.log(error)
            }
            finally {
                setloder(false)
            }
        };
        fetch_data();
        const setinterval = setInterval(fetch_data,420000);
        return () => clearInterval(setinterval)
    }, []);
    //table
    const top5 = driver.slice(0, 5);
    const top10 = driver.slice(5, 10);
    const remaining_driver = driver.slice(10);

    const renderRow = (driver) => (
        <tr key={driver.id} className={` cursor-target ${driver.position <= 3 ? "podium-row" : ""}`} >
            <td className="position-col">
                <span className={`position-badge ${driver.position === 1 ? "gold" : driver.position === 2 ? "silver" : driver.position === 3 ? "bronze" : ""}`}>
                    {driver.position}
                </span>
            </td>
            <td className="driver-col">
                <span className="car-icon">🏎️</span>
                <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "7px" }} >
                        <span className="driver-name">{driver.name}</span>
                    </div>
                </div>
            </td>
            <td className="points-col"><span className="points-value">{driver.points}</span></td>
        </tr>
    );
    if (loder)
        return (
            <div className="leaderboard-container">
                <div className="loading">
                    <div className="loading-spinner"></div>
                    Loading Championship Data...
                </div>
            </div>
        );
    if (error)
        return (
            <div className="leaderboard-container">
                <div className="error-box">
                    <h2>⚠️ Connection Error</h2>
                    <p>{error}</p>
                </div>
            </div>
        )
    return (
        <div className="leaderboard-container">
             {topdriver && <Topper driver={topdriver} />}
            <div className="two-column-wrapper">
                <div className="table-wrapper">
                    <table className="leaderboard-table">
                        <thead>
                            <tr>
                                <th>Position 🏆</th>
                                <th>Driver 👨‍✈️</th>
                                <th>Points 🔥</th>
                            </tr>
                        </thead>
                        <tbody>{top5.map(renderRow)}</tbody>
                    </table>
                </div>
                <div className="table-wrapper ">
                    <table className="leaderboard-table vishal">
                        <thead>
                            <tr>
                                <th>Position 🏆</th>
                                <th>Driver 👨‍✈️</th>
                                <th>Points 🔥</th>
                            </tr>
                        </thead>
                        <tbody>{top10.map(renderRow)}</tbody>
                    </table>
                </div>
            </div>
            {remaining_driver.length > 0 && (
                <div className="full-width-wrapper">
                    <table className="leaderboard-table">
                        <thead>
                            <tr>
                                <th>Position 🏆</th>
                                <th>Driver 👨‍✈️</th>
                                <th>Points 🔥</th>
                            </tr>
                        </thead>
                        <tbody>{remaining_driver.map(renderRow)}</tbody>
                    </table>
                </div>
            )}
        </div>
    )
}
export default Looser;
