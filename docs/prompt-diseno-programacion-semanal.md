# Prompt: Diseño base del Módulo Programación Semanal — SmartPack

> **Rol:** Actuá como diseñador UX/UI senior especializado en aplicaciones operativas B2B de alto volumen de datos. Tenés que diseñar la pantalla principal de un sistema web de escritorio para el módulo **Programación Semanal** de SmartPack, una plataforma de planificación de técnicos de campo que reemplaza un proceso actual basado en datos de formulario y planilla de excel. El objetivo es diseñar un layout funcional y visualmente atractivo para una plataforma de software

## Contexto y objetivo del diseño

El módulo debe resolver el caos de planificar semanalmente a más de 300 registros distribuidos en hojas de Excel. El usuario principal es el **Programador de técnicos**, con acceso secundario para **Supervisores** y **Directores de Operaciones**. La interfaz debe transmitir control, claridad y velocidad: el usuario debe entender la carga de la semana en una sola mirada y reaccionar antes de que los datos se actualicen.

## Estructura general de la pantalla

Diseñá una interfaz de **tres zonas principales**, de arriba hacia abajo:

1. **Barra superior de contexto**: semana seleccionada (selector con flechas anterior/siguiente), nombre del módulo, botón "Hoy", y acciones globales (guardar, exportar, ver alertas).
2. **Fila de tarjetas de resumen (KPIs)**: máximo 6 tarjetas horizontales, siempre visibles, con tendencia respecto a la semana anterior.
3. **Área de trabajo dividida**:
   - Panel izquierdo: **pool de técnicos disponibles** con estado (disponible, sobrecargado, en viaje).
   - Panel central: **tablero semanal tipo calendario/gantt** de 5 a 7 columnas (días), con filas por técnico.
   - Panel derecho (colapsable): detalle de la orden seleccionada, alertas activas y lista de conflictos.

## Tarjetas de resumen / KPIs

Incluí estas métricas exactas, con icono, valor principal y delta semanal:

- **Técnicos disponibles** hoy
- **Horas hábiles disponibles** esta semana
- **HH vendidas del mes**
- **OT abiertas**
- **Ocupación %** (barra de progreso incluida)
- **Cumplimiento semanal %**
- **Viajes en curso**

Usá semáforo visual: verde si está dentro de meta, amarillo si está en riesgo, rojo si requiere acción inmediata.

## Tablero semanal (Drag & Drop)

El tablero es el **componente central**. Diseñalo como una cuadrícula donde:

- Las **columnas son los días de la semana** (Lun a Dom, resaltando el día actual).
- Las **filas son los técnicos**.
- Cada celda puede contener **tarjetas de actividad/OT**.
- Las tarjetas deben mostrar: cliente, tipo de servicio, horario estimado, duración en HH, estado visual (programada, en curso, terminada, reprogramada), e icono de alerta si hay conflicto.
- Al arrastrar una tarjeta entre celdas, mostrá un **estado de "drop" válido/inválido** antes de soltar.
- Incluí una zona de **conflictos visibles**: cuando una asignación excede horas hábiles, se superpone con otra, o el técnico está en viaje, mostrá un indicador rojo sobre la tarjeta y en el panel derecho.

## Panel de técnicos disponibles

Mostrá una lista vertical con:

- Foto o avatar del técnico.
- Nombre y especialidad.
- Badge de carga semanal (ej: 32/40 HH).
- Estado actual (disponible, asignado, en viaje, fuera de turno).
- Permití filtrar por especialidad, zona geográfica o carga disponible.

## Panel derecho: detalle y alertas

Diseñalo como un sidebar colapsable con tres pestañas:

- **Detalle de OT**: cliente, dirección, tipo de servicio, HH estimadas, HH reales, observaciones, historial de reprogramaciones.
- **Alertas**: lista de conflictos activos de la semana, ordenados por criticidad.
- **Actividad reciente**: últimos cambios en la programación (quién, qué y cuándo).

## Sistema de diseño y estética

- **Estilo visual**: limpio, profesional, orientado a datos. No excesos decorativos.
- **Paleta sugerida**: fondo gris muy claro (`#F8F9FB`), superficies blancas, acento principal azul oscuro o índigo (`#1E3A5F`), estados en verde/amarillo/rojo.
- **Tipografía**: sans-serif legible a tamaños pequeños (Inter, Roboto o similar).
- **Densidad**: alta. El usuario necesita ver muchas actividades sin scroll excesivo, pero sin saturar.
- **Bordes y sombras sutiles** para separar tarjetas sin romper la unidad visual del tablero.

## Interacciones clave a representar

- Hover sobre tarjeta: resaltar y mostrar acciones rápidas (editar, eliminar, duplicar).
- Tarjeta en conflicto: borde rojo + tooltip con la causa.
- Cambio de semana: transición suave, skeleton mientras carga.
- Modo "vista compacta" vs "vista detallada" del tablero.

## Restricciones importantes

- **Primera versión web de escritorio**, no mobile.
- El diseño debe sentirse como una **herramienta de producción**, no como un dashboard pasivo.
- Preparado para escalar a futuros módulos (OT, viajes, facturación) sin rediseñar esta pantalla.
- Debe facilitar la visualización de los datos y permitir una gestión eficiente de los recursos.
- Debe mostrar los datos de manera clara y concisa.

## Entregable esperado

Una **pantalla principal completa en alta fidelidad** del módulo Programación Semanal, mostrando el estado de una semana típica con datos realistas . Incluye:

- al menos 8 técnicos
- 15 tarjetas de actividad distribuidas
- 2 conflictos visibles
- tarjetas de KPI completas.
