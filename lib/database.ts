'use server';

// Server-side storage using a simple JSON file approach
// For a real app, you would use a proper database

import fs from 'fs';
import path from 'path';

// Define School interface
export interface School {
  id: number;
  name: string;
  address: string;
  city: string;
  state: string;
  contact: string;
  image: string;
  email_id: string;
  created_at: string;
}

const dataFilePath = path.join(process.cwd(), 'data', 'schools.json');

// Ensure data directory exists
const dataDir = path.dirname(dataFilePath);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize with sample data if file doesn't exist
if (!fs.existsSync(dataFilePath)) {
  const initialData: School[] = [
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
    }
  ];
  fs.writeFileSync(dataFilePath, JSON.stringify(initialData, null, 2));
}

export async function getSchools(): Promise<School[]> {
  try {
    const data = fs.readFileSync(dataFilePath, 'utf8');
    return JSON.parse(data) as School[];
  } catch (error) {
    console.error('Error reading schools:', error);
    return [];
  }
}

export async function addSchool(schoolData: Omit<School, 'id' | 'created_at'>): Promise<{ success: boolean; id?: number; error?: string }> {
  try {
    const schools = await getSchools();
    const newSchool: School = {
      ...schoolData,
      id: schools.length > 0 ? Math.max(...schools.map((s: School) => s.id)) + 1 : 1,
      created_at: new Date().toISOString()
    };
    
    schools.push(newSchool);
    fs.writeFileSync(dataFilePath, JSON.stringify(schools, null, 2));
    
    return { success: true, id: newSchool.id };
  } catch (error) {
    console.error('Error adding school:', error);
    return { success: false, error: 'Failed to add school' };
  }
}