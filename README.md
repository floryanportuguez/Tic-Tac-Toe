Tic-Tac-Toe 🐱
Este es un juego de Tic-Tac-Toe (Gato) interactivo creado con React. Ofrece una experiencia de un solo jugador contra la computadora con varios niveles de dificultad (Fácil, Medio, Difícil) y un modo de dos jugadores.

Características
Modos de juego:

Jugador vs. Computadora: Tres niveles de dificultad para desafiarte.

Jugador vs. Amigo: Juega contra otra persona en el mismo dispositivo.

Inteligencia Artificial:

Fácil: La computadora hace un movimiento aleatorio.

Medio: La computadora intenta ganar o bloquear tu victoria si es posible.

Difícil: La computadora usa el algoritmo Minimax para tomar siempre el mejor movimiento posible.

Interfaz de Usuario:

Indicador de estado que muestra el turno actual, el ganador o si es un empate.

Marcadores visuales para la línea ganadora.

Botón para reiniciar el juego.

Tecnologías Utilizadas
React: Para la interfaz de usuario y la lógica del juego.

JavaScript (ES6+): Para la lógica del juego, incluyendo el algoritmo Minimax.

CSS: Para estilizar el tablero y los elementos del juego.

Cómo empezar
Para ejecutar este proyecto, sigue estos pasos:

Clona este repositorio en tu máquina local:

git clone https://github.com/tu-usuario/nombre-del-repositorio.git

(Asegúrate de cambiar https://github.com/tu-usuario/nombre-del-repositorio.git por la URL de tu propio repositorio.)

Navega al directorio del proyecto:

cd nombre-del-repositorio

Instala las dependencias:

npm install

Inicia la aplicación en modo de desarrollo:

npm start

Abre tu navegador y visita http://localhost:3000 para ver el juego.

Estructura del Proyecto
src/App.js: El componente principal de React que contiene toda la lógica del juego, el estado y el renderizado.

src/App.css: Hoja de estilos para el diseño del juego.

public/index.html: El archivo HTML principal.
