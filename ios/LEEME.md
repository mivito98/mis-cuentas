# Mis cuentas para iPhone (app nativa)

Esta carpeta convierte la app web de este repositorio en una app de iPhone que funciona sin internet.
Usa los mismos archivos (`index.html`, `app.js`, `vendor/`, `icons/`): al compilar, Xcode los copia dentro de la app.
Los datos se guardan en el iPhone. Para pasar tus datos, usa "Guardar respaldo" y "Cargar respaldo".

## Instalar en tu iPhone

1. Abre `ios/MisCuentas.xcodeproj` con Xcode (doble clic).
2. Xcode > Settings > Accounts > "+" > Apple ID. Entra con tu Apple ID.
3. A la izquierda, toca el ícono azul "MisCuentas". Pestaña "Signing & Capabilities".
   En "Team" elige tu nombre (Personal Team).
   Si dice que el Bundle Identifier no está disponible, cámbialo por otro, por ejemplo `com.tunombre.miscuentas2`.
4. Conecta el iPhone al Mac con el cable. En el iPhone toca "Confiar".
5. Arriba en Xcode, elige tu iPhone como destino.
6. En el iPhone: Ajustes > Privacidad y seguridad > Modo de desarrollador > activar. Se reinicia.
7. En Xcode toca el botón ▶ (Run).
8. La primera vez el iPhone dice "Desarrollador no confiable":
   Ajustes > General > VPN y gestión de dispositivos > tu Apple ID > Confiar. Vuelve a tocar ▶.

Con Apple ID gratis la app deja de abrir a los 7 días. Para renovarla: conecta el iPhone y toca ▶ otra vez.
Tus datos no se borran al renovarla (mientras no borres la app).
