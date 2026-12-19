# Maquetas de diseño · Muscle Tracker (Estilo Apple)

Maquetas HTML interactivas y autocontenidas creadas para comparar tres direcciones visuales basadas en las **Human Interface Guidelines (HIG)** de Apple antes de implementarlas en la aplicación React.

## Archivos

| Archivo | Propuesta | Qué incluye |
| :--- | :--- | :--- |
| `propuesta-a-salud.html` | **A · Salud** | Estilo Apple Health & Fitness. Modo claro primero (`#F2F2F7` / tarjetas `#FFFFFF`) con botón para alternar a **modo oscuro** (`#000000` / `#1C1C1E`). Pantallas: **Hoy** (anillos semanales animados, siguiente entrenamiento, mapa muscular compacto y recientes), **Entrenamiento en vivo** (cronómetro, tabla de series, marcado con temporizador de descanso de 01:30 y `+ Agregar serie`) y **Progreso** (mapa muscular interactivo frontal/trasero, gráfico por periodo y récords personales). |
| `propuesta-b-fitness-dark.html` | **B · Fitness Dark** | Solo modo oscuro (`#000000` OLED) con un solo acento vivo lima (`#A6FF00`) y cifras grandes en fuente redondeada. Mismas tres pantallas e interacciones, con racha semanal L–D en **Hoy** e "isla flotante" con anillo de cuenta regresiva para el descanso. |
| `propuesta-c-editorial.html` | **C · Editorial apple.com** | **Landing** de escritorio fluida (hero de 80 px, sección negra con mapa muscular animado al scroll y 3 tarjetas de funciones) + **Onboarding** móvil de 6 pasos interactivo (selector tipo rueda con *scroll-snap* para estatura y peso, control segmentado para sexo, lista agrupada con las 9 actividades de `OnboardingTypes.ts`, opción excluyente de principiante, frecuencia semanal y pantalla final de éxito). |

## Cómo abrirlas

- **Directamente:** haz doble clic en cualquiera de los archivos `.html` para abrirlo en tu navegador.
- **Con servidor local:** desde esta carpeta ejecuta `python -m http.server 8765` y abre `http://localhost:8765/propuesta-a-salud.html` (o `b` / `c`).

## Notas técnicas

- El único recurso externo es Tailwind CSS desde `gstatic.com/antigravity/web/dev/tailwindcss.min.js`.
- Sin Google Fonts ni Material Symbols: se usa la pila tipográfica del sistema (SF Pro en Mac/iPhone, Segoe UI en Windows) e íconos SVG en línea de trazo fino.
- En pantallas `≥ 1280 px` las propuestas A y B muestran las 3 pantallas lado a lado; en pantallas menores se muestra una a la vez mediante el control segmentado superior.

