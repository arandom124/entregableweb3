import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { UserPlus, Save, X } from 'lucide-react';
import { toast } from 'sonner';

interface Student {
  id: string;
  nombre: string;
  apellido: string;
  correo: string;
  telefono: string;
  programa: string;
  semestre: string;
}

interface StudentFormProps {
  student?: Student;
  onSave: () => void;
  onCancel: () => void;
}

const StudentForm = ({ student, onSave, onCancel }: StudentFormProps) => {
  const [formData, setFormData] = useState<Student>({
    id: '',
    nombre: '',
    apellido: '',
    correo: '',
    telefono: '',
    programa: '',
    semestre: ''
  });

  useEffect(() => {
    if (student) {
      setFormData(student);
    }
  }, [student]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const students = JSON.parse(localStorage.getItem('students') || '[]');
    
    if (student) {
      // Update existing student
      const index = students.findIndex((s: Student) => s.id === student.id);
      if (index !== -1) {
        students[index] = formData;
        toast.success('Estudiante actualizado exitosamente');
      }
    } else {
      // Add new student
      const newStudent = { ...formData, id: Date.now().toString() };
      students.push(newStudent);
      toast.success('Estudiante guardado exitosamente');
    }
    
    localStorage.setItem('students', JSON.stringify(students));
    onSave();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Nombre</label>
            <Input
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              placeholder="Nombre"
              required
              className="bg-background/50 border-border focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Apellido</label>
            <Input
              name="apellido"
              value={formData.apellido}
              onChange={handleChange}
              placeholder="Apellido"
              required
              className="bg-background/50 border-border focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Correo</label>
            <Input
              name="correo"
              type="email"
              value={formData.correo}
              onChange={handleChange}
              placeholder="correo@ejemplo.com"
              required
              className="bg-background/50 border-border focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Teléfono</label>
            <Input
              name="telefono"
              value={formData.telefono}
              onChange={handleChange}
              placeholder="300 123 4567"
              required
              className="bg-background/50 border-border focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Programa</label>
            <Input
              name="programa"
              value={formData.programa}
              onChange={handleChange}
              placeholder="Ingeniería de Sistemas"
              required
              className="bg-background/50 border-border focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Semestre</label>
            <Input
              name="semestre"
              value={formData.semestre}
              onChange={handleChange}
              placeholder="5"
              required
              className="bg-background/50 border-border focus:border-primary"
            />
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="submit" className="flex-1 btn-gradient group shadow-lg">
            <Save className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
            {student ? 'Actualizar' : 'Guardar'}
          </Button>
          <Button
            type="button"
            onClick={onCancel}
            variant="outline"
            className="border-border hover:bg-muted"
          >
            <X className="w-4 h-4 mr-2" />
            Cancelar
          </Button>
        </div>
      </form>
  );
};

export default StudentForm;
