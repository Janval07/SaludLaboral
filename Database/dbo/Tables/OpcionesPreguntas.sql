CREATE TABLE [dbo].[OpcionesPreguntas] (
    [IdOpcion]   INT           IDENTITY (1, 1) NOT NULL,
    [IdPregunta] INT           NULL,
    [Opcion]     NVARCHAR (50) NULL,
    CONSTRAINT [PK_OpcionesPreguntas] PRIMARY KEY CLUSTERED ([IdOpcion] ASC),
    CONSTRAINT [FK_OpcionesPreguntas_Pregunta] FOREIGN KEY ([IdPregunta]) REFERENCES [dbo].[Pregunta] ([id_pregunta])
);


GO
CREATE NONCLUSTERED INDEX [IX_OpcionesPreguntas_IdPregunta]
    ON [dbo].[OpcionesPreguntas]([IdPregunta] ASC);

