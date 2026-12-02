CREATE TABLE [dbo].[Formulario] (
    [id_formulario] INT           IDENTITY (1, 1) NOT NULL,
    [folio]         VARCHAR (10)  DEFAULT (NULL) NULL,
    [Fecha]         DATE          DEFAULT (NULL) NULL,
    [Respuesta]     VARCHAR (255) DEFAULT (NULL) NULL,
    [id_trabajador] INT           DEFAULT (NULL) NULL,
    [id_pregunta]   INT           DEFAULT (NULL) NULL,
    CONSTRAINT [PK__Formular__05B111FD6BD88CF7] PRIMARY KEY CLUSTERED ([id_formulario] ASC),
    CONSTRAINT [fk_pregunta] FOREIGN KEY ([id_pregunta]) REFERENCES [dbo].[Pregunta] ([id_pregunta]),
    CONSTRAINT [fk_trabajador_formulario] FOREIGN KEY ([id_trabajador]) REFERENCES [dbo].[Trabajador] ([id_trabajador])
);


GO
CREATE NONCLUSTERED INDEX [IX_Formulario_id_pregunta]
    ON [dbo].[Formulario]([id_pregunta] ASC);


GO
CREATE NONCLUSTERED INDEX [IX_Formulario_id_trabajador]
    ON [dbo].[Formulario]([id_trabajador] ASC);

