
/* ---------------------------------------------------------------------
   4. Vista (columnas = propiedades de Models/VistaPreguntas.cs)
   INNER JOIN porque id_categoria es "int" (no nullable) en el modelo;
   una pregunta sin categoría devolvería NULL y EF lanzaría excepción.
   --------------------------------------------------------------------- */
CREATE VIEW dbo.VistaPreguntas
AS
SELECT
    p.id_pregunta,
    c.id_categoria,
    c.Descripcion  AS CategoriaDescripcion,
    p.Descripcion  AS PreguntaDescripcion,
    p.IsEnabled
FROM dbo.Pregunta  AS p
INNER JOIN dbo.Categoria AS c ON c.id_categoria = p.id_categoria;