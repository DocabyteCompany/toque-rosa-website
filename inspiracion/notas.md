# Notas de diseño: concepto inmersivo Toque Rosa

Decisiones acordadas con el equipo (diciembre 2026).

## Concepto
- Paleta clara de la marca en toda la página: crema, champagne, rosa polvo. Nada de fondos negros
  ni cambios de color de fondo entre secciones.
- Hilo conductor: **una gota de aceite y su onda**.
- Gota acompañante en **dorado ámbar**, igual que la gota del video de Kling (no rosa).

## Hero (ligado al scroll, no a tiempo)
- Video Kling de 10 s convertido en secuencia de imágenes; avanza y retrocede con el scroll.
- Secuencia: gota cae → ondas de luz sobre la piel → cámara entra, agua cálida con ondas →
  cámara sale → hombro en calma con anillos.
- La última onda (código, misma posición y color que los anillos del video) se contrae y forma el
  botón "Agendar cita". El botón es HTML real, nunca parte del video.
- Antes del primer scroll: loop en reposo de 5 s (gota suspendida).
- La salida de cámara (7–8 s del video) es rápida: darle más recorrido de scroll.

## Recorrido de la gota
1. El botón del hero "suda" y forma la gota.
2. Cae sobre la tarjeta del Facial Toque Rosa, la envuelve y deja un resplandor rosa.
3. Se vuelve a formar en la esquina inferior izquierda de la tarjeta y cae a la pestaña activa de
   servicios; se desliza a la pestaña que se elija (por clic).
4. Cae al centro del anillo de opiniones (`#orbit-center`); una onda en cada cambio de opinión.
5. Pasa por detrás de "¿Lista para tu Transformación?".
6. Recorre la columna en la imagen de puntos terapéuticos (`body_pressure_points.webp`). Fin.

## Opiniones
- Anillo orbital 3D movido por el scroll; entran por la derecha, salen por la izquierda; detrás
  desaparecen. Escala con la pantalla (tarjeta 46vw en escritorio, 78vw en celular).

## Reglas fijas
- `prefers-reduced-motion`: sin gota, sin secciones fijas, todo visible de inicio.
- La gota nunca tapa texto; en celular va pegada a un costado.
- Pausa entre opiniones para leer; secciones fijas cortas (unas 2 pantallas).

## Pendiente
- Video sin marca de agua "KlingAI 4.5 Preview".
- Versión vertical del video y loops en reposo (horizontal y vertical).
- Confirmar con la clienta: Toque Rosa o Punto Rosa (va en el título del hero).
