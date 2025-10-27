'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useSchools } from '@/hooks/useSchools';
import { Trash2 } from 'lucide-react';
import { useState } from 'react';

export default function ShowSchoolsPage() {
  const { schools, deleteSchool } = useSchools();
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const handleDelete = async (id: number, name: string) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      setDeletingId(id);
      deleteSchool(id);
      setDeletingId(null);
    }
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">Schools Directory</h1>
        <p className="text-muted-foreground mb-4">
          {schools.length} {schools.length === 1 ? 'school' : 'schools'} found
        </p>
        <Button asChild>
          <Link href="/add-school">Add New School</Link>
        </Button>
      </div>
      
      {schools.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🏫</div>
          <p className="text-xl text-muted-foreground mb-4">No schools found yet</p>
          <p className="text-muted-foreground mb-6">Be the first to add a school to the directory!</p>
          <Button asChild size="lg">
            <Link href="/add-school">Add First School</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {schools.map((school) => (
            <Card key={school.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300 group relative">
              <div className="aspect-video relative bg-gray-100">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                  <span className="text-4xl">🏫</span>
                </div>
                <Button
                  variant="destructive"
                  size="sm"
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 p-0"
                  onClick={() => handleDelete(school.id, school.name)}
                  disabled={deletingId === school.id}
                >
                  {deletingId === school.id ? (
                    <span className="animate-spin">⏳</span>
                  ) : (
                    <Trash2 size={14} />
                  )}
                </Button>
              </div>
              <CardHeader className="p-4">
                <CardTitle className="text-lg font-semibold line-clamp-2">
                  {school.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <p className="text-sm text-muted-foreground mb-2 line-clamp-3">
                  {school.address}
                </p>
                <div className="flex justify-between items-center mb-2">
                  <p className="text-sm font-medium text-blue-600">{school.city}, {school.state}</p>
                </div>
                <p className="text-xs text-muted-foreground">📞 {school.contact}</p>
                <p className="text-xs text-muted-foreground">✉️ {school.email_id}</p>
                <p className="text-xs text-muted-foreground mt-2">
                  Added: {new Date(school.created_at).toLocaleDateString()}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <div className="mt-8 text-center text-sm text-muted-foreground">
        <p>💡 Data is stored in your browser and will persist between visits</p>
      </div>
    </div>
  );
}