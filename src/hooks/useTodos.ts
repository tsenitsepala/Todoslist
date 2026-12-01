import { useReducer } from "react";
import { Task } from "../types";

type Action =
  | { type: "ADD"; payload: string }
  | { type: "TOGGLE"; payload: number };

function todoReducer(state: Task[], action: Action): Task[] {
  switch (action.type) {
    case "ADD":
      return [
        ...state,
        {
          id: Date.now(),
          text: action.payload,
          done: false,
        },
      ];

    case "TOGGLE":
      return state.map((task) =>
        task.id === action.payload
          ? { ...task, done: !task.done }
          : task
      );

    default:
      return state;
  }
}

export function useTodos() {
  const [tasks, dispatch] = useReducer(todoReducer, []);

  const addTask = (text: string) => {
    dispatch({
      type: "ADD",
      payload: text,
    });
  };

  const toggleDone = (id: number) => {
    dispatch({
      type: "TOGGLE",
      payload: id,
    });
  };

  return {
    tasks,
    addTask,
    toggleDone,
  };
}