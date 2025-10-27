'use client';

import { SchoolForm } from '@/components/school-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useSchools } from '@/hooks/useSchools';
import { SchoolFormData } from '@/lib/validations';

export default function AddSchoolPage() {
  const { addSchool } = useSchools();

  const handleAddSchool = async (data: SchoolFormData & { image: string }) => {
    return addSchool(data);
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Add New School</CardTitle>
          <CardDescription>
            Fill in the details below to add a new school to the directory. All fields are required.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SchoolForm onSubmit={handleAddSchool} />
        </CardContent>
      </Card>

      <Card className="max-w-4xl mx-auto mt-8">
        <CardHeader>
          <CardTitle className="text-lg">How It Works</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>✅ Schools are stored in your browser's local storage</p>
            <p>✅ Data persists between page refreshes</p>
            <p>✅ You can add and delete schools</p>
            <p>✅ Perfect for demonstration purposes</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}