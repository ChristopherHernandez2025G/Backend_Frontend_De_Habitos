"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store";
import { setHabits } from "../store/habitsSlice";

export default function Home() {
  const dispatch = useDispatch();
  const habits = useSelector((state: RootState) => state.habits.habits);

  useEffect(() => {
    fetch("http://localhost:5000/api/habits")
      .then((res) => res.json())
      .then((data) => {
        dispatch(setHabits(data));
      })
      .catch((error) => console.error("Error al obtener hábitos:", error));
  }, [dispatch]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Mis Hábitos</h1>

      {habits.length === 0 ? (
        <p>No hay hábitos registrados</p>
      ) : (
        <ul>
          {habits.map((habit: any, index: number) => (
            <li key={index}>{habit.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}