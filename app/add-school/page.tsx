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
            Fill in the details below to add a new school to the directory. All fields are required.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SchoolForm onSubmit={handleAddSchool} />
        </CardContent>
      </Card>

      <Card className="max-w-4xl mx-auto mt-8">
        <CardHeader>
          <CardTitle className="text-lg">How to Add a School</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>1. Fill out all the fields in the form above</p>
            <p>2. Click the &quot;Add School&quot; button</p>
            <p>3. You&apos;ll see a success message when the school is added</p>
            <p>4. Go to &quot;View Schools&quot; to see your newly added school</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}