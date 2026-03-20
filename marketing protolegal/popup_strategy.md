# Estrategia de Popup: Exit-Intent para PROTOLEGAL

## Objetivo
Captar leads cualificados que están a punto de abandonar el sitio, ofreciendo una validación de seguridad (Risk Prevention) que posiciona a PROTOLEGAL como autoridad técnica en licitaciones.

## Estructura del Popup

### 1. El Gancho (Headline)
**Texto:** *¿Su propuesta cumple con todos los requisitos de la LAASSP?*
**Psicología:** Apela al miedo a la descalificación técnica, un dolor muy común en licitaciones públicas. La mención de la ley (LAASSP) filtra a curiosos y atrae solo a proveedores reales.

### 2. El Cuerpo (Body)
**Texto:** *No permita que un error administrativo lo descalifique.*
**Valor:** Refuerza la idea de prevención. Sugiere que el error es prevenible con la ayuda correcta.

### 3. El Llamado a la Acción (CTA)
**Texto:** *[Agendar Consulta Gratuita]*
**Acción:** Lleva directamente a un calendario (Calendly/HubSpot) o a un formulario breve.

## Configuración Técnica y Comportamiento

### Disparadores (Triggers)
-   **Desktop:** Intención de salida (Mouse moviéndose rápidamente hacia la barra de direcciones o botón de cerrar).
-   **Móvil:** Botón "Atrás" presionado o scroll rápido hacia arriba después de >30 segundos de inactividad.
-   **Frecuencia:** Mostrar máximo 1 vez cada 7 días por usuario para no ser intrusivo.

### Segmentación (Targeting)
-   **Páginas Clave:** Homepage, Servicios, Artículos de Blog sobre Licitaciones.
-   **Exclusiones:** No mostrar en página de "Contacto" o "Gracias" (si ya convirtieron).

## Diseño Visual
-   **Estilo:** Minimalista y Autoritario.
-   **Iconografía:** Un ícono de "Alerta/Cuidado" sutil en color ámbar o dorado, o un ícono de "Checklist" verificado.
-   **Colores:** Fondo oscuro (Gris Pizarra) con texto blanco para contraste alto, botón de CTA en Dorado o Cian.

## Flujo de Conversión
1.  **Vista:** Usuario intenta salir -> Aparece Popup.
2.  **Clic:** Usuario hace clic en "Agendar Consulta".
3.  **Destino:** Redirección a `/agendar-cita` con un mensaje: *"Vamos a revisar sus dudas sobre la LAASSP"*.
