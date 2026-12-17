# Hero Toque Rosa: prompts para Kling

Concepto: una gota de aceite cae sobre el hombro, nacen ondas de luz, la cámara entra en la onda y
todo se vuelve agua cálida en calma, la cámara se aleja y el agua vuelve a ser el hombro. En el
sitio, la última onda se contrae y forma el botón "Agendar cita" (eso lo hace el código, no Kling).

Paleta: crema, champagne, rosa polvo, oro rosado y piel natural. **Nada de azul ni de negro.**

---

## Paso 1. Imagen clave (cuadro inicial y final)

Genera primero esta imagen fija y úsala como **cuadro inicial y también como cuadro final** del
video principal. Así el video empieza y termina en el mismo hombro.

**Prompt (imagen, 16:9):**

> Extreme close-up macro photograph of a woman's bare shoulder and upper back, lying face down on a
> massage table, soft natural skin texture with fine detail, a single drop of golden massage oil
> suspended in the air just above the shoulder. High-key lighting, warm diffuse light from the left,
> cream and champagne background softly out of focus, dusty rose and rose-gold tones, luxury skincare
> commercial aesthetic, shallow depth of field, calm, serene, photorealistic, 8k.

Haz también una versión **9:16** con el mismo prompt para la versión de celular.

---

## Paso 2 (versión final, con los cuadros ya generados)

Cuadros en `inspiracion/videos/`: `inicio-*.webp` (gota suspendida) y `final-*.webp` (anillos de luz).
Imagen a video, 10 s, cuadro inicial = `inicio-*`, cuadro final = `final-*`. El mismo prompt sirve
para horizontal y vertical.

> One continuous slow-motion shot, no cuts. 0–2s: the rose-gold oil drop falls slowly from the air
> and touches the upper back. 2–4s: on contact, soft concentric rings of warm light spread across the
> skin like perfect ripples on still water; the skin does not move or deform, only light and sheen.
> 4–7s: the camera glides gently forward into the center of the ripple until the skin dissolves into
> a calm, warm liquid surface glowing with champagne, rose-gold and cream reflections, slow perfect
> concentric ripples expanding peacefully. 7–10s: the camera glides smoothly back out to the original
> framing; the liquid surface becomes the same upper back again, calm, with soft rings of light
> fading on the skin. The woman stays completely still and relaxed. Same room, same curtains, same
> warm backlight throughout. Serene, luxurious skincare commercial, photorealistic, fluid organic
> motion.

Negative prompt:

> blue water, cold tones, dark, black background, moving arms, moving head, body movement, skin
> deformation, melting skin, warping body, distorted anatomy, extra limbs, text, logo, watermark,
> camera shake, fast motion, cuts, scene change, flicker, new objects

---

## Paso 2 (original). Video principal (10 s, un solo plano continuo)

- Modo: imagen a video, con **cuadro inicial = cuadro final = imagen del paso 1**.
- Duración: 10 s. Formato: 16:9 (y luego 9:16 con la imagen vertical).
- Calidad más alta disponible. Sin cortes y sin cambios de escena.

**Prompt:**

> One continuous shot, no cuts. The suspended drop of golden oil falls in slow motion and touches the
> skin of the shoulder. At the moment of contact, soft concentric rings of warm light spread across
> the skin like perfect ripples on still water; the skin itself does not move or deform, only light
> and sheen ripple across it. The camera slowly pushes into the center of the ripple until the skin
> texture dissolves into a warm liquid surface: calm water glowing with champagne, rose-gold and
> cream reflections, slow perfect concentric ripples expanding peacefully. Then the camera gently
> pulls back and the water surface becomes the same shoulder again, still and calm, with the last
> soft ripple of light fading on the skin. Slow, fluid, organic motion, high-key warm lighting,
> luxury skincare commercial, serene, photorealistic.

**Negative prompt:**

> blue water, cold tones, dark background, black, hands, fingers, face, text, logo, watermark, skin
> deformation, melting skin, warping body, distorted anatomy, camera shake, fast motion, cuts, scene
> change, flicker

---

## Paso 3. Loop en reposo (5 s, antes de que el visitante haga scroll)

- Modo: imagen a video, con **cuadro inicial = cuadro final = imagen del paso 1**.
- Duración: 5 s. Formatos 16:9 y 9:16.

**Prompt:**

> Static camera. The drop of golden oil stays suspended just above the shoulder, gently trembling and
> catching the warm light, a soft shimmer moving across its surface. Very subtle breathing movement
> of the back. Nothing falls. High-key warm lighting, cream and rose-gold tones, calm, photorealistic,
> seamless loop.

Usa el mismo negative prompt del paso 2.

---

## Qué revisar antes de mandarlo

- La piel no se deforma; solo se mueven la luz y los reflejos.
- El agua es cálida (champagne o rosa), nunca azul.
- No hay manos ni caras deformes, texto ni marcas de agua.
- El último cuadro se parece al primero (mismo hombro, misma luz).

Deja los archivos en `inspiracion/videos/` (crea la carpeta) y yo los reviso cuadro por cuadro,
los exporto a secuencia de imágenes y construyo el hero encima.
