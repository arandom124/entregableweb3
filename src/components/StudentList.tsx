import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Pencil, Trash2, Search, Users, GraduationCap } from 'lucide-react';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface Student {
  id: string;
  nombre: string;
  apellido: string;
  correo: string;
  telefono: string;
  programa: string;
  semestre: string;
}

interface StudentListProps {
  onEdit: (student: Student) => void;
  refresh: number;
}

const StudentList = ({ onEdit, refresh }: StudentListProps) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadStudents();
  }, [refresh]);

  const loadStudents = () => {
    const stored = localStorage.getItem('students');
    if (stored) {
      setStudents(JSON.parse(stored));
    } else {
      // Initialize with mock data
      const mockStudents: Student[] = [
        {
          id: '1',
          nombre: 'Juan',
          apellido: 'Pérez',
          correo: 'juan.perez@example.com',
          telefono: '300 123 4567',
          programa: 'Ingeniería de Sistemas',
          semestre: '5'
        },
        {
          id: '2',
          nombre: 'Don',
          apellido: 'Ramon',
          correo: 'donramon@gmail.com',
          telefono: '310 987 6543',
          programa: 'Administración de Empresas',
          semestre: '3'
        },
        {
          id: '3',
          nombre: 'profesor',
          apellido: 'Girafales',
          correo: 'Girafales@hotmail.com',
          telefono: '320 456 7890',
          programa: 'Ingeniería Industrial',
          semestre: '7'
        }
      ];
      localStorage.setItem('students', JSON.stringify(mockStudents));
      setStudents(mockStudents);
    }
  };

  const handleDelete = (id: string) => {
    const updatedStudents = students.filter(s => s.id !== id);
    localStorage.setItem('students', JSON.stringify(updatedStudents));
    setStudents(updatedStudents);
    toast.success('Estudiante eliminado exitosamente');
  };

  const filteredStudents = students.filter(student =>
    student.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.apellido.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.correo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.programa.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Card className="shadow-lg border-2 border-border/50">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-primary via-secondary to-accent shadow-lg">
              <Users className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <CardTitle className="text-2xl">Lista de Estudiantes</CardTitle>
              <CardDescription>{filteredStudents.length} estudiantes registrados</CardDescription>
            </div>
          </div>
        </div>
        <div className="mt-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por nombre, correo o programa..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-background border-2 focus:border-primary"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {filteredStudents.length === 0 ? (
          <div className="text-center py-16">
            <div className="flex items-center justify-center w-20 h-20 rounded-full bg-muted mx-auto mb-4">
              <Users className="w-10 h-10 text-muted-foreground" />
            </div>
            <p className="text-lg font-medium text-muted-foreground">
              {searchTerm ? 'No se encontraron estudiantes' : 'No hay estudiantes registrados'}
            </p>
          </div>
        ) : (
          <div className="rounded-lg border-2 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50 hover:bg-muted/70">
                  <TableHead className="font-bold">Nombre Completo</TableHead>
                  <TableHead className="font-bold">Correo</TableHead>
                  <TableHead className="font-bold hidden md:table-cell">Teléfono</TableHead>
                  <TableHead className="font-bold hidden lg:table-cell">Programa</TableHead>
                  <TableHead className="font-bold text-center">Semestre</TableHead>
                  <TableHead className="font-bold text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((student) => (
                  <TableRow key={student.id} className="hover:bg-muted/30">
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                          <GraduationCap className="w-4 h-4 text-primary-foreground" />
                        </div>
                        {student.nombre} {student.apellido}
                      </div>
                    </TableCell>
                    <TableCell className="min-w-[200px]">{student.correo}</TableCell>
                    <TableCell className="hidden md:table-cell">{student.telefono}</TableCell>
                    <TableCell className="hidden lg:table-cell min-w-[200px]">{student.programa}</TableCell>
                    <TableCell className="text-center">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-lg">
                        Semestre {student.semestre}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2 justify-end">
                        <Button
                          onClick={() => onEdit(student)}
                          size="sm"
                          variant="outline"
                          className="border-primary/50 hover:bg-primary hover:text-primary-foreground shadow-sm"
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-destructive/50 hover:bg-destructive hover:text-destructive-foreground shadow-sm"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
                              <AlertDialogDescription>
                                Esta acción no se puede deshacer. Se eliminará permanentemente el registro de{' '}
                                <span className="font-semibold text-foreground">
                                  {student.nombre} {student.apellido}
                                </span>
                                .
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancelar</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDelete(student.id)}
                                className="bg-destructive hover:bg-destructive/90"
                              >
                                Eliminar
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default StudentList;
