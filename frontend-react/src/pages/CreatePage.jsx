import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const CreatePage = () => {
    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [reps, setReps] = useState('');
    const [weight, setWeight] = useState('');
    const [unit, setUnit] = useState('');
    const [date, setDate] = useState('');

    const addExercise = async () => {
        const newExercise = { name, reps, weight, unit, date };
        const response = await fetch('/exercises', {
            method: 'POST',
            body: JSON.stringify(newExercise),
            headers: { 'Content-Type': 'application/json' },
        });
        if (response.status === 201) {
            alert('Successfully added the exercise!');
        } else {
            alert(`Failed to add exercise, status code = ${response.status}`);
        }
        navigate('/');
    };

    return (
        <form onSubmit={e => { e.preventDefault(); addExercise(); }}>
            <fieldset>
                <legend>Exercise Details</legend>
                <p>
                    <label htmlFor="name">Name:</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        placeholder="Enter exercise name here"
                        onChange={e => setName(e.target.value)} 
                        required />
                </p>
                <p>
                    <label htmlFor="reps">Reps:</label>
                    <input
                        type="number"
                        id="reps"
                        value={reps}
                        placeholder="Enter reps here"
                        onChange={e => setReps(e.target.valueAsNumber)}
                        required />
                </p>
                <p>
                    <label htmlFor="weight">Weight:</label>
                    <input
                        type="number"
                        id="weight"
                        value={weight}
                        placeholder="Enter weight here"
                        onChange={e => setWeight(e.target.valueAsNumber)}
                        required />
                </p>
                <p>
                    <label htmlFor="unit">Unit:</label>
                    <select
                        id="unit"
                        value={unit}
                        onChange={e => setUnit(e.target.value)}
                        required >
                        <option value="">Select unit</option>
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
                        onChange={e => setDate(e.target.value)}
                        required />
                </p>
                <button
                    type="submit"
                >Create Exercise</button>
            </fieldset>    
        </form>
    );
}

export default CreatePage;