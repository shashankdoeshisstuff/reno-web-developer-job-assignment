// Simple in-memory database for demo purposes
// In a real app, you would use a proper database

let schools: any[] = [
  {
    id: 1,
    name: "Greenwood High School",
    address: "123 Education Street, Knowledge City",
    city: "Boston",
    state: "Massachusetts",
    contact: "1234567890",
    image: "/school.jpg",
    email_id: "contact@greenwood.edu",
    created_at: new Date().toISOString()
  },
  {
    id: 2,
    name: "Riverside Public School",
    address: "456 Learning Avenue, Riverside",
    city: "Chicago",
    state: "Illinois",
    contact: "9876543210",
    image: "/school.jpg",
    email_id: "info@riverside.edu",
    created_at: new Date().toISOString()
  },
  {
    id: 3,
    name: "Sunshine Elementary",
    address: "789 Wisdom Road, Sunnyville",
    city: "Miami",
    state: "Florida",
    contact: "5551234567",
    image: "/school.jpg",
    email_id: "hello@sunshine.edu",
    created_at: new Date().toISOString()
  }
];

let nextId = 4;

export async function getSchools() {
  // Simulate database delay
  await new Promise(resolve => setTimeout(resolve, 100));
  return schools;
}

export async function addSchool(school: any) {
  // Simulate database delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const newSchool = {
    ...school,
    id: nextId++,
    created_at: new Date().toISOString()
  };
  
  schools.push(newSchool);
  return { success: true, id: newSchool.id };
}