import './Dashboard.css'
import { useParams } from 'react-router-dom';
export default function Dashboard() {
    const {first_name} = useParams();
    return (
        <div className="dashboard">
            <h1>Dashboard</h1>
            <p>Hello {first_name}</p>
        </div>
    );
}