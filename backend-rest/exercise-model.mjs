import mongoose from 'mongoose';
import 'dotenv/config';

const EXERCISE_DB_NAME = 'exercise_db';
const EXERCISE_CLASS = 'Exercise';

let Exercise = undefined;

// Connect to the MongoDB server and create the Exercise model.
async function connect(){
    try{
        await mongoose.connect(process.env.MONGODB_CONNECT_STRING, {dbName: EXERCISE_DB_NAME});
        Exercise = mongoose.connection;
        console.log("Successfully connected to MongoDB using Mongoose!");
        Exercise = createModel();
    } catch (error) {
        console.log(error);
        throw Error(`Could not connect to MongoDB ${error.message}`)
    }
}

/**
 * Define a schema for the Exercise class. Create and return a model from it.
 * @returns A model object for the ExerciseSchema.
 */
function createModel(){
    const exerciseSchema = new mongoose.Schema({
        name: { type: String, required: true },
        reps: { type: Number, required: true },
        weight: { type: Number, required: true },
        unit: { type: String, required: true },
        date: { type: Date, required: true }
    });
    return mongoose.model(EXERCISE_CLASS, exerciseSchema);
}

// Create an exercise document and save it to the database. Return the saved document.
async function createExercise(name, reps, weight, unit, date){
    const exercise = new Exercise({ name: name, reps: reps, weight: weight, unit: unit, date: date });
    return await exercise.save();
}

// Find all exercises and return them as an array.
async function findExercises(){
    return await Exercise.find({}).exec();
}

// Find an exercise by its id and return it.
async function findExerciseById(id){
    return await Exercise.findById(id).exec();
}

// Update exercise by id with given filter.
async function updateExercise(id, filter){
    return await Exercise.findByIdAndUpdate(id, filter, {returnDocument: 'after'}).exec();
}

// Delete exercise by id.
async function deleteExercise(id){
    return await Exercise.findByIdAndDelete(id).exec();
}

export { connect, createExercise, findExercises, findExerciseById, updateExercise, deleteExercise };