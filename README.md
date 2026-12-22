# TromeHTML: SITVA 3D

Mapa 3D del transporte del Valle de Aburrá (metro, tranvía, cables y rutas alimentadoras), hecho con MapLibre.

## Cómo ejecutarlo

    python -m http.server 8000

Abre http://localhost:8000. Abrir `index.html` con doble clic no permite leer el archivo GeoJSON.

## Datos

1. `alimentadores.geojson`, si contiene rutas (`features`, en longitud y latitud).
2. Si no, la capa "Rutas Alimentadoras" de datos abiertos del Metro de Medellín.

## Limitaciones

La simulación es esquemática: no usa GPS en vivo. Los trazados de troncales y cables son aproximados.
