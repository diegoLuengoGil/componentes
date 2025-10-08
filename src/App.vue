<script setup>
import { ref } from 'vue'
const hovered = ref(null)

const botones = [
  {
    id: 'botonFacebu',
    icon: ['fab', 'facebook'],
    label: 'FACEBOOK',
    divId: 'divFacebu',
    hoverColor: '#3b5998',
    boxShadow: '0 4px 20px #18243f',
  },
  {
    id: 'botonTuiter',
    icon: ['fab', 'twitter'],
    label: 'TWITTER',
    divId: 'divTuiter',
    hoverColor: '#1da1f2',
    boxShadow: '0 4px 20px #0d95e8',
  },
  {
    id: 'botonInsta',
    icon: ['fab', 'instagram'],
    label: 'INSTAGRAM',
    divId: 'divInsta',
    hoverColor:
      'radial-gradient(circle at 10% 107%, #fdf497 0%, #fdf497 5%, #fd5949 35%, #d6249f 60%, #8328eb 90%)',
    boxShadow: '0 4px 20px #d6249f',
  },
  {
    id: 'botonWeibo',
    icon: ['fab', 'weibo'],
    label: 'WEIBO',
    divId: 'divWeibo',
    hoverColor: '#e6162d',
    boxShadow: '0 4px 20px #b50b1c',
  },
  {
    id: 'botonTwitch',
    icon: ['fab', 'twitch'],
    label: 'TWITCH',
    divId: 'divTwitch',
    hoverColor: '#9146ff',
    boxShadow: '0 4px 20px #6441a5',
  },
  {
    id: 'botonTiktok',
    icon: ['fab', 'tiktok'],
    label: 'TIKTOK',
    divId: 'divTiktok',
    hoverColor: '#010101',
    boxShadow: '0 4px 20px #010101',
  },
  {
    id: 'botonSpotify',
    icon: ['fab', 'spotify'],
    label: 'SPOTIFY',
    divId: 'divSpotify',
    hoverColor: '#1db954',
    boxShadow: '0 4px 20px #1db954',
  },
]

function boton1Pulsado(event) {
  const target = event.currentTarget
  target.classList.remove('boton1-animado')
  void target.offsetWidth
  target.classList.add('boton1-animado')
}
</script>

<template>
  <div id="conjuntoBotones">
    <button
      v-for="boton in botones"
      :key="boton.id"
      :id="boton.id"
      class="boton1 boton1-animado"
      @click="boton1Pulsado"
      @mouseover="hovered = boton.id"
      @mouseleave="hovered = null"
      :style="
        hovered === boton.id
          ? { backgroundColor: boton.hoverColor, boxShadow: boton.boxShadow, color: 'white' }
          : {}
      "
    >
      <div :id="boton.divId" class="divIcono">
        <font-awesome-icon :icon="boton.icon" />
        <h3>{{ boton.label }}</h3>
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
/*----------------------------------------------------------*/
/* ANCHO DE BOTONES ----------------------------------------*/
/*----------------------------------------------------------*/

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

.boton1:hover #divTwitch {
  width: 4.5rem;
}

.boton1:hover #divTiktok {
  width: 5rem;
}
.boton1:hover #divSpotify {
  width: 5rem;
}
/*----------------------------------------------------------*/
/* ESTILOS DE BOTONES AL PASAR POR ENCIMA ------------------*/
/*----------------------------------------------------------*/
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

#botonTwitch:hover {
  background-color: #9146ff;
  border: solid 1px #6441a569;
  color: white;
  box-shadow: 0 4px 20px #6441a5;
}

#botonTiktok:hover {
  background-color: #010101;
  border: solid 1px #01010169;
  color: white;
  box-shadow: 0 4px 20px #010101;
}

#botonSpotify:hover {
  background-color: #1db954;
  border: solid 1px #1db95469;
  color: white;
  box-shadow: 0 4px 20px #1db954;
}

/*----------------------------------------------------------*/

body {
  font-family: sans-serif;
  font-weight: 900;
}
h3 {
  font-size: small;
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
