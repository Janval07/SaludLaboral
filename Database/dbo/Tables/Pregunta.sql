CREATE TABLE [dbo].[Pregunta] (
    [id_pregunta]  INT           IDENTITY (1, 1) NOT NULL,
    [id_categoria] INT           NULL,
    [Descripcion]  VARCHAR (255) DEFAULT (NULL) NULL,
    [IsEnabled]    BIT           NULL,
    CONSTRAINT [PK__Pregunta__6867FFA498FDB63D] PRIMARY KEY CLUSTERED ([id_pregunta] ASC),
    CONSTRAINT [FK_Pregunta_Categoria] FOREIGN KEY ([id_categoria]) REFERENCES [dbo].[Categoria] ([id_categoria])
);


GO
CREATE NONCLUSTERED INDEX [IX_Pregunta_id_categoria]
    ON [dbo].[Pregunta]([id_categoria] ASC);

