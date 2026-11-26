import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const UpdatePage = ({ exerciseToUpdate }) => {
    const navigate = useNavigate();

    const [name, setName] = useState(exerciseToUpdate.name);
    const [reps, setReps] = useState(exerciseToUpdate.reps);
    const [weight, setWeight] = useState(exerciseToUpdate.weight);
    const [unit, setUnit] = useState(exerciseToUpdate.unit);
    const [date, setDate] = useState(exerciseToUpdate.date.split('T')[0]);

    const updateExercise = async () => {
        const updatedExercise = { name, reps, weight, unit, date };
        const response = await fetch(`/exercises/${exerciseToUpdate._id}`, {
            method: 'PUT',
            body: JSON.stringify(updatedExercise),
            headers: { 'Content-Type': 'application/json' },
        });
        if (response.status === 200) {
            alert('Successfully updated the exercise!');
        } else {
            alert(`Failed to update exercise, status code = ${response.status}`);
        }
        navigate('/');
    };

    return (
        <form onSubmit={e => { e.preventDefault(); updateExercise(); }}>
            <fieldset>
                <legend>Exercise Details</legend>
                <p>
                    <label htmlFor="name">Name:</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={e => setName(e.target.value)} />
                </p>
                <p>
                    <label htmlFor="reps">Reps:</label>
                    <input
                        type="number"
                        id="reps"
                        value={reps}
                        onChange={e => setReps(e.target.valueAsNumber)} />
                </p>
                <p>
                    <label htmlFor="weight">Weight:</label>
                    <input
                        type="number"
                        id="weight"
                        value={weight}
                        onChange={e => setWeight(e.target.valueAsNumber)} />
                </p>
                <p>
                    <label htmlFor="unit">Unit:</label>
                    <select
                        id="unit"
                        value={unit}
                        onChange={e => setUnit(e.target.value)}>
                        <option value="lbs">lbs</option>
                        <option value="kgs">kgs</option>
                        <option value="miles">miles</option>
                    </select>
                </p>
                <p>
                    <label htmlFor="date">Date:</label>
                    <input
                        type="date"
                        id="date"
                        value={date}
                        onChange={e => setDate(e.target.value)} />
                </p>
                <button
                    type="submit"
                >Update Exercise</button>
            </fieldset>    
        </form>
    );
}

export default UpdatePage;