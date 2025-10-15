import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import StudentForm from '@/components/StudentForm';
import StudentList from '@/components/StudentList';
import { AppSidebar } from '@/components/AppSidebar';
import { SidebarProvider, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Plus, GraduationCap } from 'lucide-react';

interface Student {
  id: string;
  nombre: string;
  apellido: string;
  correo: string;
  telefono: string;
  programa: string;
  semestre: string;
}

const Dashboard = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | undefined>();
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/auth');
    }
  }, [isAuthenticated, navigate]);

  const handleEdit = (student: Student) => {
    setEditingStudent(student);
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    setIsDialogOpen(false);
    setEditingStudent(undefined);
    setRefresh(prev => prev + 1);
  };

  const handleCancel = () => {
    setIsDialogOpen(false);
    setEditingStudent(undefined);
  };

  const handleNewStudent = () => {
    setEditingStudent(undefined);
    setIsDialogOpen(true);
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <SidebarInset className="flex-1">
          <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-2 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4">
            <SidebarTrigger />
            <div className="flex items-center gap-2 flex-1">
              <div className="flex items-center gap-2">
               <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <GraduationCap className="h-4 w-4 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="text-sm font-semibold">Panel Administrativo</h1>
                  <p className="text-xs text-muted-foreground">Sistema de Gestión de Estudiantes</p>
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 p-6">
            <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  Gestión de Estudiantes
                </h2>
                <p className="text-muted-foreground mt-1">
                  Administra y consulta la información de los estudiantes
                </p>
              </div>
              <Button onClick={handleNewStudent} className="btn-gradient group shadow-lg">
                <Plus className="w-4 h-4 mr-2 group-hover:rotate-90 transition-transform" />
                Nuevo Estudiante
              </Button>
            </div>

            <StudentList onEdit={handleEdit} refresh={refresh} />
          </main>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-2xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {editingStudent ? 'Editar Estudiante' : 'Nuevo Estudiante'}
                </DialogTitle>
              </DialogHeader>
              <StudentForm
                student={editingStudent}
                onSave={handleSave}
                onCancel={handleCancel}
              />
            </DialogContent>
          </Dialog>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
};

export default Dashboard;
