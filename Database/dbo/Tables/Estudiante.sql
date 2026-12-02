CREATE TABLE [dbo].[Estudiante] (
    [id_estudiante] INT           NOT NULL,
    [Nombre]        VARCHAR (20)  DEFAULT (NULL) NULL,
    [Apellidos]     VARCHAR (20)  DEFAULT (NULL) NULL,
    [Grupo]         VARCHAR (10)  DEFAULT (NULL) NULL,
    [Contrasena]    VARCHAR (20)  DEFAULT (NULL) NULL,
    [Rol]           NVARCHAR (50) NULL,
    CONSTRAINT [PK__Estudian__E0B2763CE0427A2D] PRIMARY KEY CLUSTERED ([id_estudiante] ASC)
);

