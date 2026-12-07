# casharpitas-web

Nueva web de **Casharpitas**: escuela y laboratorio de café de Moyobamba, San Martín, y marca de café **Perro Bravo**.
La construye un equipo de agentes de Claude coordinado en **herdr**.

- Vista previa (cuando esté publicada): https://eduardolc21.github.io/casharpitas-web/
- Brief y decisiones: [`docs/brief.md`](docs/brief.md)
- Quién hace qué, y en qué orden: [`docs/plan-de-trabajo.md`](docs/plan-de-trabajo.md)
- Animaciones elegidas: [`docs/efectos.md`](docs/efectos.md)
- Prompts de cada agente: [`equipo/`](equipo/)

## Cómo arrancar en herdr

1. Instala herdr y su integración con Claude Code (una sola vez):
   ```bash
   curl -fsSL https://releases.herdr.dev/app/install.sh | sh
   herdr integration install claude
   ```
2. Clona este repo y crea un espacio `casharpitas` en herdr, en la carpeta del repo.
3. En el primer panel, abre Claude Code y pega:
   ```
   Eres el Líder del proyecto. Lee equipo/00-lider.md y sigue sus instrucciones desde la Fase 0.
   La carpeta de activos de Casharpitas está en: <RUTA DE TU CARPETA>
   ```
4. El Líder ejecuta `herdr --skill` para aprender los comandos de tu versión de herdr, y él mismo arranca a los demás agentes en el orden del plan. Tú solo apruebas en las **puertas 1 y 2**.

## Orden en una línea

`A0 → (A1 ║ A2 ║ A3 ║ A5-infra) → Puerta 1 → A3 tokens (║ A1 textos) → (A5 ║ A4 ║ A1-inglés ║ A6) → Puerta 2 → A6 → (A5 ║ A4) → link final`
