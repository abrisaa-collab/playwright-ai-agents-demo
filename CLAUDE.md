# Reglas de calidad para pruebas con IA
- Responde siempre en español.
- Nunca generar pruebas sin un plan aprobado en specs/.
- Cada escenario lleva un tag con el ID de la historia (ej. @HU-101).
- El healer solo puede cambiar locators; nunca modificar asserts.
  Si un assert parece incorrecto, detenerse y reportarlo.
- Preferir locators por rol o texto (getByRole, getByText) sobre CSS.
- Usar solo datos de prueba sintéticos.
