import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Send, Check } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  service: z.string().min(1, "Please select a service"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      return apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      setIsSubmitted(true);
      form.reset();
      toast({
        title: "Thank you for your enquiry!",
        description: "We will contact you within 24 hours.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit enquiry. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    contactMutation.mutate(data);
  };

  if (isSubmitted) {
    return (
      <Card className="mt-12 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
        <CardContent className="p-8 text-center">
          <Check className="w-16 h-16 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
          <p className="text-lg">
            We've received your enquiry and will contact you within 24 hours.
          </p>
          <Button
            onClick={() => setIsSubmitted(false)}
            variant="secondary"
            className="mt-4"
            data-testid="button-submit-another"
          >
            Submit Another Enquiry
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mt-12 bg-gradient-to-r from-primary to-secondary text-primary-foreground" id="contact">
      <CardContent className="p-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-2xl font-bold mb-4">Need Expert Tax Advice?</h3>
            <p className="mb-6">
              Get personalized guidance from qualified chartered accountants. Download detailed reports and book a consultation.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center">
                <span>✓ Chartered Certified Accountants</span>
              </div>
              <div className="flex items-center">
                <span>✓ Tax Planning & Compliance</span>
              </div>
              <div className="flex items-center">
                <span>✓ Business Advisory Services</span>
              </div>
            </div>
          </div>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <Input
                placeholder="Full Name"
                {...form.register("name")}
                data-testid="input-contact-name"
                className="bg-primary-foreground text-foreground focus:ring-2 focus:ring-accent"
              />
              {form.formState.errors.name && (
                <p className="text-xs text-red-200 mt-1">{form.formState.errors.name.message}</p>
              )}
            </div>
            <div>
              <Input
                type="email"
                placeholder="Email Address"
                {...form.register("email")}
                data-testid="input-contact-email"
                className="bg-primary-foreground text-foreground focus:ring-2 focus:ring-accent"
              />
              {form.formState.errors.email && (
                <p className="text-xs text-red-200 mt-1">{form.formState.errors.email.message}</p>
              )}
            </div>
            <div>
              <Input
                type="tel"
                placeholder="Phone Number"
                {...form.register("phone")}
                data-testid="input-contact-phone"
                className="bg-primary-foreground text-foreground focus:ring-2 focus:ring-accent"
              />
            </div>
            <div>
              <Select onValueChange={(value) => form.setValue("service", value)}>
                <SelectTrigger 
                  data-testid="select-contact-service"
                  className="bg-primary-foreground text-foreground focus:ring-2 focus:ring-accent"
                >
                  <SelectValue placeholder="How can we help?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tax-planning">Tax Planning & Advice</SelectItem>
                  <SelectItem value="self-assessment">Self-Assessment Returns</SelectItem>
                  <SelectItem value="business-accounting">Business Accounting</SelectItem>
                  <SelectItem value="vat">VAT Registration & Returns</SelectItem>
                  <SelectItem value="company-formation">Company Formation</SelectItem>
                  <SelectItem value="general">General Enquiry</SelectItem>
                </SelectContent>
              </Select>
              {form.formState.errors.service && (
                <p className="text-xs text-red-200 mt-1">{form.formState.errors.service.message}</p>
              )}
            </div>
            <Button
              type="submit"
              disabled={contactMutation.isPending}
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
              data-testid="button-submit-contact"
            >
              <Send className="w-4 h-4 mr-2" />
              {contactMutation.isPending ? "Sending..." : "Get Free Consultation"}
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}
