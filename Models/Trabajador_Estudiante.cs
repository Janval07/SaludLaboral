using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace Final.Models;

[Index("id_estudiante", Name = "IX_Trabajador_Estudiante_id_estudiante")]
[Index("id_trabajador", Name = "IX_Trabajador_Estudiante_id_trabajador")]
public partial class Trabajador_Estudiante
{
    [Key]
    public int id { get; set; }

    [StringLength(50)]
    [Unicode(false)]
    public string? Observacion { get; set; }

    [StringLength(100)]
    [Unicode(false)]
    public string? Diagnostico { get; set; }

    public int? id_trabajador { get; set; }

    public int? id_estudiante { get; set; }

    [ForeignKey("id_estudiante")]
    [InverseProperty("Trabajador_Estudiante")]
    public virtual Estudiante? id_estudianteNavigation { get; set; }

    [ForeignKey("id_trabajador")]
    [InverseProperty("Trabajador_Estudiante")]
    public virtual Trabajador? id_trabajadorNavigation { get; set; }
}
