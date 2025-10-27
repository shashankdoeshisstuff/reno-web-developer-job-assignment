import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function HomePage() {
  return (
    <div className="container mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">School Management Demo</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          A fully functional demo of a school management system built with Next.js, React Hook Form, and shadcn/ui.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
        <Card>
          <CardHeader>
            <CardTitle>Add Schools</CardTitle>
            <CardDescription>
              Use the form to add new schools with validation. See real-time form validation in action.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <a href="/add-school">Add New School</a>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Browse Schools</CardTitle>
            <CardDescription>
              View all schools in a beautiful card layout. Perfect for showcasing school information.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild variant="outline" className="w-full">
              <a href="/show-schools">View All Schools</a>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Demo Features</CardTitle>
            <CardDescription>
              This demo showcases a complete school management system with the following features:
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h3 className="font-semibold">Frontend Features</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>Next.js 14 with App Router</li>
                  <li>React Hook Form with validation</li>
                  <li>Zod schema validation</li>
                  <li>shadcn/ui components</li>
                  <li>Responsive design</li>
                  <li>TypeScript</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">Functionality</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>Add school form with validation</li>
                  <li>View schools in card layout</li>
                  <li>Server actions for data handling</li>
                  <li>Real-time form validation</li>
                  <li>Error handling</li>
                  <li>Loading states</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}