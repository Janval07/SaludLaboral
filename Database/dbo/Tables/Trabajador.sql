CREATE TABLE [dbo].[Trabajador] (
    [id_trabajador] INT          IDENTITY (1, 1) NOT NULL,
    [Nombre]        VARCHAR (30) DEFAULT (NULL) NULL,
    [Apellidos]     VARCHAR (30) DEFAULT (NULL) NULL,
    [Edad]          INT          DEFAULT (NULL) NULL,
    [Sexo]          VARCHAR (50) DEFAULT (NULL) NULL,
    [Estado_Civil]  VARCHAR (15) DEFAULT (NULL) NULL,
    [Escolaridad]   VARCHAR (20) DEFAULT (NULL) NULL,
    [id_empresa]    INT          DEFAULT (NULL) NULL,
    CONSTRAINT [PK__Trabajad__767D20B28ECDBADB] PRIMARY KEY CLUSTERED ([id_trabajador] ASC),
    CONSTRAINT [fk_empresa] FOREIGN KEY ([id_empresa]) REFERENCES [dbo].[Empresa] ([id_empresa])
);


GO
CREATE NONCLUSTERED INDEX [IX_Trabajador_id_empresa]
    ON [dbo].[Trabajador]([id_empresa] ASC);

