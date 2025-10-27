import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getSchools } from '@/lib/database';

export default async function ShowSchoolsPage() {
  const schools = await getSchools();

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">Schools Directory</h1>
        <p className="text-muted-foreground">
          {schools.length} {schools.length === 1 ? 'school' : 'schools'} found
        </p>
      </div>
      
      {schools.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🏫</div>
          <p className="text-xl text-muted-foreground mb-4">No schools found yet</p>
          <p className="text-muted-foreground">Add the first school to get started!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {schools.map((school) => (
            <Card key={school.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="aspect-video relative bg-gray-100">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                  <span className="text-4xl">🏫</span>
                </div>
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
                <div className="flex justify-between items-center">
                  <p className="text-sm font-medium text-blue-600">{school.city}, {school.state}</p>
                  <p className="text-xs text-muted-foreground">{school.contact}</p>
                </div>
                <p className="text-xs text-muted-foreground mt-2">{school.email_id}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Card className="max-w-4xl mx-auto mt-8">
        <CardHeader>
          <CardTitle className="text-lg">Demo Information</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            This demo shows {schools.length} sample schools. You can add more schools using the form.
            All data is stored in memory for demonstration purposes.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}