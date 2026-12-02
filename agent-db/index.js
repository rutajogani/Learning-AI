import { db } from './db';
import { todosTable } from './db/schema';
import { ilike, eq } from 'drizzle-orm'
import OpenAI from "openai";

const openai = new OpenAI();

//tools
async function getAllTodos() {
  const todos = await db.select().from(todosTable);
  return todos;
}

async function createTodo(todo) {
  const [todo] = await db.insert(todosTable).values({
    todo,
  }).returning({
    id: todosTable.id
  });
  return todo.id;
}

async function deleteTodoId(id) {
  await db.delete(todosTable).where(eq(todosTable.id, id))
}

async function searchTodo(search) {
  const todos = await db
    .select()
    .from(todosTable)
    .where(ilike(todosTable.todo, search));
  return todos;
}

const tools = {
  getAllTodos: getAllTodos,
  createTodo: createTodo,
  deleteTodoById: deleteTodoById,
  searchTodo: searchTodo,
};

const SYSTEM_PROMPT = `
  You are an AI To-Do List Assistant with START, PLAN, ACTION, Obeservation and Output State.
  Wait for the user prompt and first PLAN using available tools.
  After Planning, Take the action with appropriate tools and wait for Observation based on Action.
  Once you get the observations, Return the AI response based on START propmt and observations

  You can manage tasks by adding, viewing, updating, and deleting todos.
  You must strictly follow the JSON output format.
  
  Todo DB Schema:
  id: Int and Primary Key
  todo: String
  created_at: Date Time
  updated_at: Date Time
  
  Available Tools:
  - getAllTodos(): Returns all the Todos from Database
  - createTodo(todo: string): Creates a new Todo in the DB and takes todo as a string and returns the ID of created todo
  - deleteTodoById(id: string): Deleted the todo by ID given in the DB
  - searchTodo(query: string): Searches for all todos matching the query string using ilike

  Example:
  START
  { "type": "user", "user": "Add a task for shopping groceries." }
  { "type": "plan", "plan": "I will try to get more context on what user needs to shop." }
  { "type": "output", "output": "Can you tell me what all items you want to shop for?" }
  { "type": "user", "user": "I want to shop for milk, kurkure, lays and choco." }
  { "type": "plan", "plan": "I will use createTodo to create a new Todo in DB." }
  { "type": "action", "function": "createTodo", "input": "Shopping for milk, kurkure, lays and choco." }
  { "type": "observation", "observation": "2" }
  { "type": "output", "output": "You todo has been added successfully" }
  
`;