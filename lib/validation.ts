import { on } from "events";
import { z } from "zod";

export const SignUpFormValidation = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be at most 50 characters"),
  email: z.string().email("Invalid email address"),
  phone: z
    .string()
    .refine((phone) => /^\+\d{10,15}$/.test(phone), "Invalid phone number"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(50, "Password must be at most 50 characters"),
});

export const LoginFormValidation = z.object({
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(50, "Password must be at most 50 characters"),
});

export const UserDetailFormValidation = z.object({
  birthDate: z.coerce.date(),
  gender: z.enum(["MALE", "FEMALE", "OTHER"]),
  address: z
    .string()
    .min(5, "Address must be at least 5 characters")
    .max(500, "Address must be at most 500 characters"),
  emergencyContactName: z
    .string()
    .min(2, "Contact name must be at least 2 characters")
    .max(50, "Contact name must be at most 50 characters"),
  emergencyContactNumber: z
    .string()
    .refine(
      (emergencyContactNumber) => /^\+\d{10,15}$/.test(emergencyContactNumber),
      "Invalid phone number"
    ),
});

export const JobFormValidation = z.object({
  clientName: z
    .string()
    .min(2, "Client name must be at least 2 characters")
    .max(50, "Client name must be at most 50 characters"),
  clientPhone: z
    .string()
    .refine((clientPhone) => /^\+\d{10,15}$/.test(clientPhone), "Invalid phone number"),
  title: z
    .string()
    .min(2, "Title must be at least 2 characters")
    .max(100, "Title must be at most 50 characters"),
  jobType: z
    .string()
    .min(2, "Job type must be at least 2 characters")
    .max(50, "Job type must be at most 50 characters"),
  description: z
    .string()
    .min(5, "Description must be at least 5 characters")
    .max(500, "Description must be at most 500 characters"),
  schedule: z.coerce.date(),
  address: z
    .string()
    .min(3, "Location must be at least 5 characters")
    .max(50, "Location must be at most 50 characters"),
  jobStatus: z.enum(["ASSIGNMENT", "CLIENT_OUT_OF_OFFICE", "ORGANIATION_HOLIDAY", "NOT_AVAILABLE_FOR_JOB", "CANCELED", "COMPLETED"]),
  onSiteName: z
    .string()
    .min(2, "Onsite name must be at least 2 characters")
    .max(50, "Onsite name must be at most 50 characters"),
  onSitePhone: z
    .string()
    .refine((onSitePhone) => /^\+\d{10,15}$/.test(onSitePhone), "Invalid phone number"),
  onSiteEmail: z.string().email("Invalid email address"),
  // How to add Validation form a TeamMembers array which include name, phone, role, userId
  // interpreterTeam: z.array(
  //   z.object({
  //     name: z
  //       .string()
  //       .min(2, "Name must be at least 2 characters")
  //       .max(50, "Name must be at most 50 characters"),
  //     phone: z
  //       .string()
  //       .refine((phone) => /^\+\d{10,15}$/.test(phone), "Invalid phone number"),
  //     userId: z.string().optional(),
  //   })
  // ).optional(),
})
// date: z.coerce.date(),
  // time: z.string(),
  // duration: z.string(),
  // pay: z.number().positive("Pay must be a positive number"),