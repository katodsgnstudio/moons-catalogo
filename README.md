# Catálogo Web MOON'S Streetwear (Barranquilla, Colombia)

Catálogo estático 100 % compatible con **GitHub Pages** (sin compiladores, sin dependencias de servidor y con rutas relativas `./` e `img/`).

## Estructura de archivos
- `index.html` — Estructura editorial HTML (387 líneas).
- `themes.css` — Sistema de 4 temas estacionales controlados por `<html data-theme="...">`.
- `catalog-data.js` — Configuración centralizada:
  - `WHATSAPP_NUMBER`: línea oficial de WhatsApp (cambiar aquí actualiza todo el sitio).
  - `MOONS_THEMES`: textos, badges, tickers, beneficios y cápsulas por tema.
  - `MOONS_PRODUCTS`: arreglo modular de referencias, telas y precios.
- `app.js` — Renderizado dinámico, bolsa de compras (`localStorage`), cálculo de Combos Dúo, regla de anticipo (50 %), formulario de despacho, modales legales (Leyes 1480 y 1581) y enlace a WhatsApp.
- `img/` — Imágenes optimizadas para web.

## Sistema de 4 temas (`?theme=`)
Por defecto carga `data-theme="base"`. Para probar o enlazar campañas estacionales:
- `?theme=base` — Colección 27 (permanente)
- `?theme=carnaval` — Carnaval 27
- `?theme=amor-amistad` — Amor & Amistad 27
- `?theme=diciembre` — Diciembre 27 (modo oscuro con franjas hueso `#F4F1EA`)

## Tarifario y reglas de negocio
- **Prendas:** Algodón Cuello Redondo `$39.900` · 100% Algodón `$44.900` · Oversize Tela Pesada 100% Algodón `$64.900`.
- **Combos Dúo:** Cuello Redondo `$74.900` · 100% Algodón `$84.900` · Mixto `$99.900` · Oversize `$119.900`.
- **Pedidos grupales / lotes (4+ / 6+ / 12+):** desde `$29.900` c/u cotizando por WhatsApp (50 % de anticipo).
- **Domicilio Barranquilla:** `$5.000` (1 prenda) / **Gratis** en 2+ prendas.
- **Anticipo de producción (50 %):** aplicado automáticamente en pedidos de 2+ prendas o envíos nacionales (flete al cobro).
