import { 
  type User, 
  type InsertUser,
  type ContactInquiry,
  type InsertContactInquiry,
  type Testimonial,
  type InsertTestimonial,
  type Event,
  type InsertEvent
} from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createContactInquiry(inquiry: InsertContactInquiry): Promise<ContactInquiry>;
  getContactInquiries(): Promise<ContactInquiry[]>;
  
  getVisibleTestimonials(): Promise<Testimonial[]>;
  
  getActiveEvents(): Promise<Event[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private contactInquiries: ContactInquiry[];
  private testimonials: Testimonial[];
  private events: Event[];

  constructor() {
    this.users = new Map();
    this.contactInquiries = [];
    this.testimonials = [];
    this.events = [];
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createContactInquiry(inquiry: InsertContactInquiry): Promise<ContactInquiry> {
    const id = randomUUID();
    const contactInquiry: ContactInquiry = {
      ...inquiry,
      id,
      createdAt: new Date(),
    };
    this.contactInquiries.push(contactInquiry);
    return contactInquiry;
  }

  async getContactInquiries(): Promise<ContactInquiry[]> {
    return this.contactInquiries;
  }

  async getVisibleTestimonials(): Promise<Testimonial[]> {
    return this.testimonials.filter(t => t.isVisible);
  }

  async getActiveEvents(): Promise<Event[]> {
    return this.events.filter(e => e.isActive);
  }
}

export const storage = new MemStorage();
