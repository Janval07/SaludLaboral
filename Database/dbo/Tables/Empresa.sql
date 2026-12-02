CREATE TABLE [dbo].[Empresa] (
    [id_empresa] INT          IDENTITY (1, 1) NOT NULL,
    [Nombre]     VARCHAR (20) DEFAULT (NULL) NULL,
    CONSTRAINT [PK__Empresa__4A0B7E2C89810474] PRIMARY KEY CLUSTERED ([id_empresa] ASC)
);

