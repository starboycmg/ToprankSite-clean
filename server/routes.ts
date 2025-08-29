import type { Express } from "express";
import { createServer, type Server } from "http";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", (req, res) => {
    const { firstName, lastName, email, phone, subject, message } = req.body;
    
    // Log the contact form submission (in production, this would be sent via email)
    console.log("Contact form submission:", {
      name: `${firstName} ${lastName}`,
      email,
      phone,
      subject,
      message,
      timestamp: new Date().toISOString()
    });

    res.json({ 
      success: true, 
      message: "Thank you for your message. We'll get back to you within 24 hours." 
    });
  });

  // Distributor application submission endpoint
  app.post("/api/distributor", (req, res) => {
    const { 
      companyName, 
      contactPerson, 
      email, 
      phone, 
      businessLocation, 
      businessFocus, 
      yearsInBusiness,
      territoryInterest,
      additionalInfo 
    } = req.body;
    
    // Log the distributor application (in production, this would be sent via email and stored)
    console.log("Distributor application:", {
      companyName,
      contactPerson,
      email,
      phone,
      businessLocation,
      businessFocus,
      yearsInBusiness,
      territoryInterest,
      additionalInfo,
      timestamp: new Date().toISOString()
    });

    res.json({ 
      success: true, 
      message: "Thank you for your application. Our partnership team will review it and contact you within 3-5 business days." 
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
