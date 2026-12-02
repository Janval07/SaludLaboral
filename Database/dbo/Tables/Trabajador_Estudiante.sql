CREATE TABLE [dbo].[Trabajador_Estudiante] (
    [id]            INT           IDENTITY (1, 1) NOT NULL,
    [Observacion]   VARCHAR (50)  CONSTRAINT [DF__Trabajado__Obser__5BE2A6F2] DEFAULT (NULL) NULL,
    [Diagnostico]   VARCHAR (100) CONSTRAINT [DF__Trabajado__Diagn__5CD6CB2B] DEFAULT (NULL) NULL,
    [id_trabajador] INT           CONSTRAINT [DF__Trabajado__id_tr__5DCAEF64] DEFAULT (NULL) NULL,
    [id_estudiante] INT           CONSTRAINT [DF__Trabajado__id_es__5EBF139D] DEFAULT (NULL) NULL,
    CONSTRAINT [PK_Trabajador_Estudiante] PRIMARY KEY CLUSTERED ([id] ASC),
    CONSTRAINT [fk_estudiante] FOREIGN KEY ([id_estudiante]) REFERENCES [dbo].[Estudiante] ([id_estudiante]),
    CONSTRAINT [fk_trabajador] FOREIGN KEY ([id_trabajador]) REFERENCES [dbo].[Trabajador] ([id_trabajador])
);


GO
CREATE NONCLUSTERED INDEX [IX_Trabajador_Estudiante_id_trabajador]
    ON [dbo].[Trabajador_Estudiante]([id_trabajador] ASC);


GO
CREATE NONCLUSTERED INDEX [IX_Trabajador_Estudiante_id_estudiante]
    ON [dbo].[Trabajador_Estudiante]([id_estudiante] ASC);

