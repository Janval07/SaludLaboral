CREATE TABLE [dbo].[Categoria] (
    [id_categoria] INT           IDENTITY (1, 1) NOT NULL,
    [Descripcion]  VARCHAR (255) DEFAULT (NULL) NULL,
    [Valoracion]   VARCHAR (5)   DEFAULT (NULL) NULL,
    CONSTRAINT [PK__Categori__CD54BC5A7E847557] PRIMARY KEY CLUSTERED ([id_categoria] ASC)
);

