"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store";
import { setHabits } from "../store/habitsSlice";

export default function Home() {
  const dispatch = useDispatch();
  const habits = useSelector((state: RootState) => state.habits.habits);

  const fetchHabits = () => {
    fetch("http://localhost:5000/api/habits")
      .then((res) => res.json())
      .then((data) => {
        dispatch(setHabits(data));
      })
      .catch((error) => console.error("Error:", error));
  };

  useEffect(() => {
    fetchHabits();
  }, [dispatch]);

  const completeHabit = async (id: string) => {
    try {
      await fetch(`http://localhost:5000/api/habits/${id}/complete`, {
        method: "PUT",
      });

      fetchHabits();
    } catch (error) {
      console.error("Error completando hábito:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-8 text-center">
        Habit Tracker
      </h1>

      {habits.length === 0 ? (
        <p className="text-center text-gray-500">
          No hay hábitos registrados
        </p>
      ) : (
        <div className="grid gap-6 max-w-xl mx-auto">
          {habits.map((habit: any) => {

            const progress = Math.min((habit.streak / 66) * 100, 100);

            return (
              <div
                key={habit._id}
                className="bg-white shadow-lg rounded-xl p-6"
              >
                <h2 className="text-xl font-semibold mb-4">
                  {habit.name}
                </h2>

                {/* Barra de progreso dinámica */}
                <div className="w-full bg-gray-300 rounded-full h-4 mb-4">
                  <div
                    className="bg-green-500 h-4 rounded-full"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>

                {/* Botón Done */}
                <button
                  onClick={() => completeHabit(habit._id)}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
                >
                  Done
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
