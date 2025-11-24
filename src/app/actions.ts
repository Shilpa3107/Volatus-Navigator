"use server";

import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  division: z.string().min(1, { message: "Please select a division." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

export type ContactFormState = {
  message: string;
  success: boolean;
};

export async function submitContactForm(
  data: z.infer<typeof contactFormSchema>
): Promise<ContactFormState> {
  const validatedFields = contactFormSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      success: false,
      message: "Invalid data provided. Please check the form and try again.",
    };
  }

  // Here you would typically send an email, save to a database, or route to the correct division.
  // For this demo, we'll just log the data to the console.
  console.log("New Contact Form Submission:", validatedFields.data);

  return {
    success: true,
    message: "Thank you! Your message has been sent successfully.",
  };
}
