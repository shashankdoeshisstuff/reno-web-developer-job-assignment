'use client';

import { useState, useEffect } from 'react';
import { School } from '@/lib/database';

// Sample initial data
const initialSchools: School[] = [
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

export function useSchools() {
  const [schools, setSchools] = useState<School[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load schools from localStorage on mount
  useEffect(() => {
    try {
      const savedSchools = localStorage.getItem('schools');
      if (savedSchools) {
        setSchools(JSON.parse(savedSchools));
      } else {
        setSchools(initialSchools);
        localStorage.setItem('schools', JSON.stringify(initialSchools));
      }
    } catch (error) {
      console.error('Error loading schools from localStorage:', error);
      setSchools(initialSchools);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save to localStorage whenever schools change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('schools', JSON.stringify(schools));
    }
  }, [schools, isLoaded]);

  const addSchool = (schoolData: Omit<School, 'id' | 'created_at'>) => {
    const newSchool: School = {
      ...schoolData,
      id: schools.length > 0 ? Math.max(...schools.map(s => s.id)) + 1 : 1,
      created_at: new Date().toISOString()
    };
    
    const updatedSchools = [...schools, newSchool];
    setSchools(updatedSchools);
    return { success: true, id: newSchool.id };
  };

  const deleteSchool = (id: number) => {
    const updatedSchools = schools.filter(school => school.id !== id);
    setSchools(updatedSchools);
    return { success: true };
  };

  return {
    schools,
    addSchool,
    deleteSchool,
    isLoaded
  };
}