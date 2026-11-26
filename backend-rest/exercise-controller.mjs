import 'dotenv/config';
import express from 'express';
import asyncHandler from 'express-async-handler';
import * as exercises from './exercise-model.mjs';

const app = express();
app.use(express.json());

const PORT = process.env.PORT;

const ERROR_INVALID_REQUEST = {Error: 'Invalid request'}
const ERROR_NOT_FOUND = {Error: 'Not found'}


// Helper function to validate the req body and get the filter object from the request query parameters
function validateAndGetFilter(body){
    const { name, reps, weight, unit, date } = body;
    const filter = {};

    // validate name
    if(name !== undefined) {
        if (typeof name !== 'string' || name.length < 1) {
            filter.valid = false;  
            return filter; 
        } else {
            filter.name = name;
        }
    }
    // validate reps
    if(reps !== undefined) {
        if (typeof reps !== 'number' || !Number.isInteger(reps) || reps <= 0) {
            filter.valid = false;    
            return filter;
        } else {
            filter.reps = Number(reps);
        }
    }
    // validate weight
    if(weight !== undefined) {
        if (typeof weight !== 'number' || !Number.isInteger(weight) || weight < 0) {
            filter.valid = false; 
            return filter;
        } else {
            filter.weight = Number(weight);
        }
    }
    // validate unit
    if(unit !== undefined) {
        if (typeof unit !== 'string' || (unit !== 'kgs' && unit !== 'lbs' && unit !== 'miles')) {
            filter.valid = false; 
            return filter;
        } else {
            filter.unit = unit;
        }
    }
    // validate date

    if (date !== undefined) {
        if (isNaN(Date.parse(date))) {
            filter.valid = false;
            return filter; 
        } else {
            filter.date = new Date(date);
        }
    }
    return filter;
}

// Create using POST /exercises
app.post('/exercises', asyncHandler(async (req, res) => {
    const { name, reps, weight, unit, date} = req.body;

    // check for missing parameters
    if (name === undefined || reps === undefined || weight === undefined || unit === undefined || date === undefined) {
        return res.status(400).json(ERROR_INVALID_REQUEST);
    }

    //validation
    const filter = validateAndGetFilter(req.body);
    if (filter.valid === false) {
        return res.status(400).json(ERROR_INVALID_REQUEST);
    }

    if (filter.date === undefined) {
        filter.date = Date.now();
    }

    // if all parameters are valid, create the exercise and return it
    const exercise = await exercises.createExercise(filter.name, filter.reps, filter.weight, filter.unit, filter.date);    
    res.status(201).json(exercise);
}));

// Read using GET /exercises
app.get('/exercises', asyncHandler(async (req, res) => {
    const allExercises = await exercises.findExercises();
    res.status(200).json(allExercises);
}));

// Read one using GET /exercises/:id
app.get('/exercises/:id', asyncHandler(async (req, res) => {
    const { id } = req.params;
    const exercise = await exercises.findExerciseById(id);
    if (!exercise) {
        return res.status(404).json(ERROR_NOT_FOUND);
    }
    res.status(200).json(exercise);
}));

// Update using PUT /exercises/:id
app.put('/exercises/:id', asyncHandler(async (req, res) => {
    const { id } = req.params;
    const filter = validateAndGetFilter(req.body);
    if (filter.valid === false) {
        return res.status(400).json(ERROR_INVALID_REQUEST);
    }
    const exercise = await exercises.updateExercise(id, filter);
    if (!exercise) {
        return res.status(404).json(ERROR_NOT_FOUND);
    }
    res.status(200).json(exercise);
}));

// Delete using DELETE /exercises/:id
app.delete('/exercises/:id', asyncHandler(async (req, res) => {
    const { id } = req.params;
    const exercise = await exercises.deleteExercise(id);
    if (!exercise) {
        return res.status(404).json(ERROR_NOT_FOUND);
    }
    res.status(204).send();
}));

await exercises.connect();

app.listen(PORT, async()=>{   
    console.log(`Server listening on port: ${PORT}`)
});