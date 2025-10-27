import { SchoolForm } from '@/components/school-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { addSchool } from '@/lib/database';
import { SchoolFormData } from '@/lib/validations';

async function handleAddSchool(data: SchoolFormData & { image: string }) {
  'use server';
  return await addSchool(data);
}

export default function AddSchoolPage() {
  return (
    <div className="container mx-auto py-8 px-4">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Add New School</CardTitle>
          <CardDescription>
            Fill in the details below to add a new school. All fields are required and validated in real-time.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SchoolForm onSubmit={handleAddSchool} />
        </CardContent>
      </Card>

      <Card className="max-w-4xl mx-auto mt-8">
        <CardHeader>
          <CardTitle className="text-lg">Demo Note</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            This is a demo application. Schools are stored in memory and will reset when the page refreshes.
            In a production environment, this would connect to a real database.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}