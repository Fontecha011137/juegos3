"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Juego1() {
  const canvasSize = 400; // Tamaño del "canvas"
  const tileSize = 20;    // Tamaño de cada segmento

  const [snake, setSnake] = useState([{ x: 200, y: 200 }]);
  const [direction, setDirection] = useState("RIGHT");
  const [food, setFood] = useState({ x: 100, y: 100 });
  const [gameOver, setGameOver] = useState(false);
  const [speed, setSpeed] = useState(200);
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);

  // Generar comida aleatoria
  const generateFood = () => {
    const x = Math.floor(Math.random() * (canvasSize / tileSize)) * tileSize;
    const y = Math.floor(Math.random() * (canvasSize / tileSize)) * tileSize;
    return { x, y };
  };

  // Control de teclado
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp" && direction !== "DOWN") setDirection("UP");
      if (e.key === "ArrowDown" && direction !== "UP") setDirection("DOWN");
      if (e.key === "ArrowLeft" && direction !== "RIGHT") setDirection("LEFT");
      if (e.key === "ArrowRight" && direction !== "LEFT") setDirection("RIGHT");
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [direction]);

  // Lógica principal del juego
  useEffect(() => {
    if (gameOver) return;

    const interval = setInterval(() => {
      setSnake((prev) => {
        const newSnake = [...prev];
        const head = { ...newSnake[0] };

        if (direction === "UP") head.y -= tileSize;
        if (direction === "DOWN") head.y += tileSize;
        if (direction === "LEFT") head.x -= tileSize;
        if (direction === "RIGHT") head.x += tileSize;

        // Colisiones
        if (
          head.x < 0 ||
          head.x >= canvasSize ||
          head.y < 0 ||
          head.y >= canvasSize ||
          newSnake.some((segment) => segment.x === head.x && segment.y === head.y)
        ) {
          setGameOver(true);
          return prev;
        }

        newSnake.unshift(head);

        // Comer comida
        if (head.x === food.x && head.y === food.y) {
          setFood(generateFood());
          setScore((prevScore) => prevScore + 1);

          // Subir nivel y velocidad cada 5 puntos
          if ((score + 1) % 5 === 0) {
            setLevel((prev) => prev + 1);
            setSpeed((prev) => Math.max(50, prev - 20));
          }
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }, speed);

    return () => clearInterval(interval);
  }, [direction, food, gameOver, speed, score]);

  // Reiniciar juego
  const resetGame = () => {
    setSnake([{ x: 200, y: 200 }]);
    setDirection("RIGHT");
    setFood(generateFood());
    setGameOver(false);
    setSpeed(200);
    setLevel(1);
    setScore(0);
  };

  return (
    <div className="flex flex-col justify-center items-center text-center h-screen bg-zinc-900">
      <h1 className="text-3xl font-bold mb-4 text-white">Juego de la Culebrita</h1>

      {/* HUD */}
      <div className="text-white mb-4">
        <p>Puntaje: {score}</p>
        <p>Nivel: {level}</p>
        <p>Velocidad: {speed} ms</p>
      </div>

      {/* Canvas */}
      <div
        style={{
          width: canvasSize,
          height: canvasSize,
          background: "#111",
          position: "relative",
          borderRadius: 8,
        }}
      >
        {snake.map((segment, i) => (
          <div
            key={i}
            style={{
              width: tileSize,
              height: tileSize,
              background: "lime",
              position: "absolute",
              left: segment.x,
              top: segment.y,
              borderRadius: 4,
            }}
          />
        ))}

        <div
          style={{
            width: tileSize,
            height: tileSize,
            background: "red",
            position: "absolute",
            left: food.x,
            top: food.y,
            borderRadius: 4,
          }}
        />
      </div>

      {/* Game Over */}
      {gameOver && (
        <div className="mt-4 text-center">
          <h2 className="text-2xl font-bold text-red-500">¡GAME OVER!</h2>
          <button
            onClick={resetGame}
            className="mt-3 px-6 py-3 bg-green-600 text-white rounded-full shadow-lg hover:bg-green-700 transition duration-200 cursor-pointer"
          >
            Reiniciar
          </button>
        </div>
      )}

      {/* Botón volver al menú */}
      <div className="mt-6 flex justify-center">
        <Link href="/">
          <button className="px-6 py-3 bg-blue-600 text-white rounded-full font-semibold shadow-lg hover:bg-blue-700 transition duration-200 cursor-pointer">
            Volver al Menú
          </button>
        </Link>
      </div>
    </div>
  );
}
