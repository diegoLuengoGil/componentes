<script setup>
import { ref } from 'vue'

// 1. Ref para el primer botón (aunque no aparece en el template que has puesto,
//    lo incluyo por si estaba en otra parte del HTML original)
const botonPrincipal = ref(null)

// 2. Método para la animación de un solo botón
function botonPulsado(event) {
  // 'event.currentTarget' es el elemento del DOM al que está unido el listener (@click)
  const target = event.currentTarget

  // La lógica para forzar el reflow para reiniciar la animación
  target.classList.remove('boton-animado')
  void target.offsetWidth // Fuerza el reflow
  target.classList.add('boton-animado')
}

// 3. Método para la animación de los botones con clase 'boton1'
//    Este método es el mismo, pero lo nombramos genérico para los botones de redes sociales.
function boton1Pulsado(event) {
  const target = event.currentTarget

  // Lógica para reiniciar la animación 'boton1-animado'
  target.classList.remove('boton1-animado')
  void target.offsetWidth // Fuerza reflow
  target.classList.add('boton1-animado')
}
</script>

<template>
  <div id="conjuntoBotones">
    <button id="botonFacebu" class="boton1 boton1-animado" @click="boton1Pulsado">
      <div id="divFacebu" class="divIcono">
        <font-awesome-icon :icon="['fab', 'facebook']" />
        <h3>FACEBOOK</h3>
      </div>
    </button>
    <button id="botonTuiter" class="boton1 boton1-animado" @click="boton1Pulsado">
      <div id="divTuiter" class="divIcono">
        <font-awesome-icon :icon="['fab', 'twitter']" />
        <h3>TWITTER</h3>
      </div>
    </button>
    <button id="botonInsta" class="boton1 boton1-animado" @click="boton1Pulsado">
      <div id="divInsta" class="divIcono">
        <font-awesome-icon :icon="['fab', 'instagram']" />
        <h3>INSTAGRAM</h3>
      </div>
    </button>
    <button id="botonWeibo" class="boton1 boton1-animado" @click="boton1Pulsado">
      <div id="divWeibo" class="divIcono">
        <font-awesome-icon :icon="['fab', 'weibo']" />
        <h3>WEIBO</h3>
      </div>
    </button>
  </div>
</template>

<style scoped>
#conjuntoBotones {
  display: flex;
  gap: 10px;
  margin-top: 20px;
  /* position: relative;
  left: 50%;
  top: 50%;
  transform: translateY(50%) translateX(-50%) scale(2); */
  width: fit-content;
}

body {
  font-family: sans-serif;
  font-weight: 900;
}
h3 {
  font-size: small;
}

#hola {
  color: blue;
  font-size: 24px;
  background-color: lightgray;
  width: fit-content;
  padding: 10px;
  border-radius: 5px;
}
body {
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  height: 100vh;
  margin: 0;
}
@keyframes clickScale {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(0.9);
  }
  100% {
    transform: scale(1);
  }
}
#boton {
  padding: 10px 20px;
  font-size: 16px;
  background-color: blue;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.1s ease;
}
#boton:hover {
  background-color: darkblue;
  transform: scale(1.05);
}

.boton-animado {
  animation: clickScale 0.3s;
}

.boton1 {
  background-color: #ffffff;
  border: solid 1px #e9e9e9;
  border-radius: 5px;
  box-shadow: 0 4px 20px #00000033;
  padding: 1rem;
  transition: all 0.3s ease;
  cursor: pointer;
}

.boton1-animado {
  animation: clickScale 0.3s;
}

.boton1:hover {
  background-color: #f0f0f0;
  /* padding-right: 6.5rem; */
}

#botonFacebu:hover {
  background-color: #3b5998;
  border: solid 1px #32497969;
  color: white;
  box-shadow: 0 4px 20px #18243f;
}

#botonTuiter:hover {
  background-color: #1da1f2;
  border: solid 1px #0d95e869;
  color: white;
  box-shadow: 0 4px 20px #0d95e8;
}

#botonInsta:hover {
  background: radial-gradient(
    circle at 10% 107%,
    #fdf497 0%,
    #fdf497 5%,
    #fd5949 35%,
    #d6249f 60%,
    #8328eb 90%
  );
  border: none;
  color: white;
  box-shadow: 0 4px 20px #d6249f;
}
#botonWeibo:hover {
  background-color: #e6162d;
  border: solid 1px #b50b1c69;
  color: white;
  box-shadow: 0 4px 20px #b50b1c;
}

.divIcono {
  position: relative;
  width: 1rem;
  height: fit-content;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 10px;
  transition: all 0.3s ease;
}

.boton1:hover #divFacebu {
  width: 6rem;
}

.boton1:hover #divTuiter {
  width: 5rem;
}

.boton1:hover #divInsta {
  width: 6rem;
}

.boton1:hover #divWeibo {
  width: 4.5rem;
}

.divIcono i {
  font-size: 1rem;
}

.divIcono i,
.divIcono h3 {
  position: relative;
  margin: 0;
  transition: opacity 0.1s;
  height: fit-content;
  width: fit-content;
}

.divIcono h3 {
  opacity: 0;
  pointer-events: none;
  clip-path: inset(0 100% 0 0); /* Oculta todo excepto el borde izquierdo */
  transition:
    opacity 0.3s ease,
    clip-path 0.3s ease;
}

.boton1:hover .divIcono i {
  opacity: 1;
}

.boton1:hover .divIcono h3 {
  opacity: 1;
  pointer-events: auto;
  clip-path: inset(0 0 0 0); /* Revela todo el texto */
}
</style>
