import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { db } from "@db";
import { contactInquiries, testimonials, events, insertContactInquirySchema } from "@shared/schema";
import { desc, eq } from "drizzle-orm";
import { sendContactInquiryEmail } from "./email";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact Inquiry Routes
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactInquirySchema.parse(req.body);
      const [inquiry] = await db.insert(contactInquiries).values(validatedData).returning();
      
      // Send email notification (non-blocking, errors are handled internally)
      sendContactInquiryEmail(inquiry).catch(err => {
        console.error('Email notification error:', err);
      });
      
      res.json(inquiry);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Testimonials Routes
  app.get("/api/testimonials", async (req, res) => {
    try {
      const visibleTestimonials = await db
        .select()
        .from(testimonials)
        .where(eq(testimonials.isVisible, true))
        .orderBy(desc(testimonials.createdAt));
      res.json(visibleTestimonials);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Events Routes
  app.get("/api/events", async (req, res) => {
    try {
      const activeEvents = await db
        .select()
        .from(events)
        .where(eq(events.isActive, true))
        .orderBy(events.eventDate);
      res.json(activeEvents);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
