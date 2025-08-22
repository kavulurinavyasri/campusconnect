
import type { Institution, LostAndFoundItem, Notice, CanteenMenuItem } from './types';

export const institutions: Institution[] = [
  { id: '1', name: 'Apex Institute of Technology' },
  { id: '2', name: 'Meridian University' },
  { id: '3', name: 'St. Xavier\'s College' },
  { id: '4', name: 'Pinnacle School of Business' },
];

export const lostAndFoundItems: LostAndFoundItem[] = [
  {
    id: '1',
    type: 'found',
    status: 'Found',
    itemName: 'iPhone 14 Pro',
    description: 'Found near the library. The screen has a small crack on the top right. The case is clear with a sticker.',
    imageUrl: 'https://placehold.co/400x300.png',
    finderName: 'Jane Doe',
    finderRollNo: '23K61A05A1',
    finderPhone: '123-456-7890',
    date: '2024-07-20',
  },
  {
    id: '2',
    type: 'lost',
    status: 'Lost',
    itemName: 'Black Jansport Backpack',
    description: 'Lost my backpack, probably in the main canteen. It has a laptop, a blue water bottle, and my textbooks.',
    imageUrl: 'https://placehold.co/400x300.png',
    finderName: 'John Smith',
    finderRollNo: '23K61A05B2',
    finderPhone: '098-765-4321',
    date: '2024-07-19',
  },
  {
    id: '3',
    type: 'found',
    status: 'Returned',
    itemName: 'Student ID Card',
    description: 'Found an ID card for a student named Alex Ray. It was on the floor in Building C, Room 301.',
    imageUrl: 'https://placehold.co/400x300.png',
    finderName: 'Admin Office',
    finderRollNo: 'ADMIN',
    finderPhone: 'N/A',
    date: '2024-07-18',
  },
    {
    id: '4',
    type: 'found',
    status: 'Found',
    itemName: 'Silver Water Bottle',
    description: 'A silver stainless steel water bottle left on a bench near the sports complex. Has some dents.',
    imageUrl: 'https://placehold.co/400x300.png',
    finderName: 'Sam Wilson',
    finderRollNo: '23K61A05C3',
    finderPhone: '555-555-5555',
    date: '2024-07-21',
  },
];

export const notices: Notice[] = [
    {
        id: '1',
        title: 'Annual Tech Fest "Innovate 2024"',
        content: 'Get ready for the most awaited event of the year! Innovate 2024 is happening from August 15th to 17th. Workshops, competitions, and guest lectures from industry experts. Register now!',
        author: 'Admin',
        date: '2024-07-15',
        isPinned: true,
    },
    {
        id: '2',
        title: 'Library Closure for Maintenance',
        content: 'The central library will be closed on July 25th and 26th for annual maintenance and system upgrades. Please return all books by July 24th.',
        author: 'Admin',
        date: '2024-07-12',
        isPinned: false,
    },
    {
        id: '3',
        title: 'Mid-Term Examination Schedule',
        content: 'The schedule for the upcoming mid-term examinations has been posted on the department notice boards and the college website. Exams will commence from August 5th.',
        author: 'Admin',
        date: '2024-07-10',
        isPinned: false,
    },
    {
        id: '4',
        title: 'Campus Placement Drive - TechCorp',
        content: 'TechCorp will be conducting a recruitment drive for final year students on August 1st. Eligible students must register with the placement cell by July 28th.',
        author: 'Admin',
        date: '2024-07-20',
        isPinned: true,
    }
];

export const canteenMenu: CanteenMenuItem[] = [
  {
    id: '1',
    name: 'Vegetable Biryani',
    category: 'Lunch Special',
    price: 75,
    isAvailable: true,
  },
  {
    id: '2',
    name: 'Hot and Sour Soup',
    category: 'Evening Snack',
    price: 40,
    isAvailable: true,
  },
  {
    id: '3',
    name: 'Margherita Pizza',
    category: 'Dinner Special',
    price: 120,
    isAvailable: false,
  },
  {
    id: '4',
    name: 'Masala Dosa',
    category: 'Lunch Special',
    price: 60,
    isAvailable: true,
  },
  {
    id: '5',
    name: 'Samosa (2 pcs)',
    category: 'Evening Snack',
    price: 25,
    isAvailable: true,
  },
   {
    id: '6',
    name: 'Cold Coffee',
    category: 'Beverage',
    price: 50,
    isAvailable: true,
  },
];
