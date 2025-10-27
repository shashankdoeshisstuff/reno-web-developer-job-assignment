import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getSchools } from '@/lib/database';
import Link from 'next/link';

export default async function HomePage() {
  const schools = await getSchools();

  return (
    <div className="container mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">School Management System</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          A fully functional school management system where you can add and view schools in real-time.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg">
            <Link href="/add-school">Add New School</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/show-schools">
              View Schools ({schools.length})
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <span className="text-2xl mr-2">📝</span>
              Add Schools
            </CardTitle>
            <CardDescription>
              Use our intuitive form to add new schools with complete information including contact details and location.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>✓ Real-time form validation</li>
              <li>✓ Contact information</li>
              <li>✓ Location details</li>
              <li>✓ Email verification</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <span className="text-2xl mr-2">🏫</span>
              Browse Schools
            </CardTitle>
            <CardDescription>
              View all schools in a beautiful card layout. Perfect for showcasing school information to visitors.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>✓ Beautiful card design</li>
              <li>✓ Contact information</li>
              <li>✓ Location details</li>
              <li>✓ Responsive layout</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <span className="text-2xl mr-2">🚀</span>
              Instant Updates
            </CardTitle>
            <CardDescription>
              See your changes immediately. Schools you add appear instantly in the directory.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>✓ Real-time updates</li>
              <li>✓ No page refresh needed</li>
              <li>✓ Success feedback</li>
              <li>✓ Error handling</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="max-w-4xl mx-auto mt-16">
        <Card>
          <CardHeader className="text-center">
            <CardTitle>Ready to Get Started?</CardTitle>
            <CardDescription>
              Join {schools.length} other schools in our directory
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button asChild size="lg">
              <Link href="/add-school">Add Your First School</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}