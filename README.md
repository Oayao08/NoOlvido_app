# RecallAI - Frontend Demo (HTML/CSS/JS)

Este repositorio incluye una demo funcional de interfaz para RecallAI construida con:
- HTML5
- CSS3 moderno y responsive
- JavaScript vanilla

## Archivos principales
- `index.html`: interfaz principal de la aplicación.
- `styles.css`: estilos visuales (layout, componentes, responsive).
- `app.js`: lógica de interacción (navegación de vistas, carga de apuntes, test, dashboard y plan diario).

## Funcionalidades UI incluidas
- Navegación lateral con vistas:
  - Dashboard
  - Subir apuntes
  - Sesión de test
  - Repasos diarios
- Dashboard con KPIs:
  - Temas dominados
  - Temas en riesgo
  - Precisión media
- Formulario de subida de apuntes (simulado).
- Sesión de preguntas tipo test (simulada).
- Generación de plan diario de repasos (priorización por riesgo/retención).
- Diseño responsive para desktop y móvil.

## Ejecutar localmente
Puedes abrir `index.html` directamente o servirlo con un servidor local:

```bash
python3 -m http.server 8000
```

Luego abre: `http://localhost:8000`
