import { Link } from 'react-router-dom';
import ExerciseTable from '../components/ExerciseTable';
import { useState , useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function RetrievePage({ setExerciseToUpdate}) {
    const [exercises, setExercises] = useState([]);
    const navigate = useNavigate();

    const getExercises = async () => {
        const response = await fetch('/exercises');
        const data = await response.json();
        setExercises(data);
    };

    useEffect(() => {
        getExercises();
    }, []);

    const onDelete = async (_id) => {
        const response = await fetch(`/exercises/${_id}`, { method: 'DELETE' });
        if (response.status === 204) {
            getExercises();
            alert(`Successfully deleted an exercise!`);
            navigate('/');
        } else {
            alert(`Failed to delete exercise with id = ${_id}, status code = ${response.status}`);
        }
    };

    const onEdit = (exercise) => {
        setExerciseToUpdate(exercise);
        navigate('/update');
    };


    return (
        <>
            <h2>Exercise Log</h2>
            <p>List of your current exercises</p>
            <ExerciseTable exercises={exercises} onDelete={onDelete} onEdit={onEdit}></ExerciseTable>
        </>
    );
}

export default RetrievePage;